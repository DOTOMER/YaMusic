"""Package local YaMusic templates on Linux, without fetching binaries."""
import argparse
import hashlib
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile
import zipfile

from patch import ROOT, LINUX, WINDOWS, assemble, sources

TEMPLATES = {
    'Linux': '3c881c45321772e5e1ef6676e9bccc27b141a043a31d6ddd13c11de373ac74a4',
    'Windows': 'e7cb23b8eff6f12199d239ef916305be466a05b0beba1bc9279cdb4cf75561f7',
}


def digest(path):
    with path.open('rb') as src:
        return hashlib.file_digest(src, 'sha256').hexdigest()


def package(platform, folder, changes, release, check):
    linux = platform == 'Linux'
    ext = '.tar.gz' if linux else '.zip'
    archive = folder / ('YaMusic-5.86.0-' + platform + '-x64' + ext)
    if digest(archive) != TEMPLATES[platform]:
        raise ValueError('Wrong template: ' + str(archive))
    with tempfile.TemporaryDirectory() as temp:
        stage = Path(temp)
        work = stage / 'build'
        work.mkdir()
        if linux:
            with tarfile.open(archive) as source:
                source.extractall(work, filter='data')
        else:
            with zipfile.ZipFile(archive) as source:
                source.extractall(work)
        app = work / ('YaMusic-' + platform + '-x64')
        target = app / 'resources/app.asar'
        expected = LINUX if linux else WINDOWS
        target.write_bytes(assemble(target, changes, expected if release or check else None))
        readme = app / 'README.txt'
        readme.write_text(readme.read_text().replace('YaMusic 5.86.0', 'YaMusic v1.0 (5.86.0)'))
        if linux:
            header = (ROOT / 'packaging/install.sh.in').read_bytes()
            subprocess.run(['sh', '-n'], input=header, check=True)
            out = stage / 'YaMusic-v1.0-Linux-x64-Setup.run'
            if not check:
                payload = stage / 'payload.tar.gz'
                subprocess.run(['tar', 'czf', payload, app.name], cwd=work, check=True)
                with out.open('wb') as stream, payload.open('rb') as src:
                    stream.write(header.replace(b'@SHA256@', digest(payload).encode()))
                    shutil.copyfileobj(src, stream)
                out.chmod(0o755)
        else:
            with (work / 'files.nsh').open('w') as script:
                for path in sorted(app.rglob('*'), reverse=True):
                    cmd = 'RMDir' if path.is_dir() else 'Delete'
                    name = str(path.relative_to(app)).replace('/', '\\')
                    print(cmd + ' "$INSTDIR\\' + name + '"', file=script)
            shutil.copyfile(ROOT / 'packaging/setup.nsi', work / 'setup.nsi')
            out = stage / 'YaMusic-v1.0-Windows-x64-Setup.exe'
            if not check:
                subprocess.run(['makensis', '-V2', 'setup.nsi'], cwd=work, check=True)
        if not check:
            dest = ROOT / 'dist' / out.name
            dest.parent.mkdir(exist_ok=True)
            shutil.copy2(out, dest)
            print(digest(dest), dest)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('base', type=Path)
    parser.add_argument('templates', type=Path)
    parser.add_argument('--target', choices=[*TEMPLATES, 'both'], default='both')
    parser.add_argument('--release', action='store_true')
    parser.add_argument('--check', action='store_true', help='Verify both ASAR hashes without packaging')
    args = parser.parse_args()
    changes = sources(args.base, args.release or args.check)
    for system in TEMPLATES:
        if args.target in ('both', system):
            package(system, args.templates, changes, args.release, args.check)

