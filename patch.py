"""Apply the YaMusic Island changes to a compatible local Electron archive."""
import argparse
import hashlib
import json
from pathlib import Path
import struct
import subprocess

ROOT = Path(__file__).resolve().parent
BASE = '2f62bb473c20e8b0d92cec03716d4efa5e703d64c344fa66caa050ad1dd8097d'
LINUX = 'f4bf72ee701e3c9733595e6c4c4f9a139e167f765e0da0ead06e1b2263b0507b'
WINDOWS = '8c09989574333def1e3b26dc97fa9b92ea3fc58acf2203aa3901c8db7b5df637'


def sha(data):
    return hashlib.sha256(data).hexdigest()


def brand(data):
    for old, new in [(b'yandexMusicMod', b'yaMusic'), (b'YandexMusicMod', b'YaMusic'),
                     (b'Yandex Music Mod', b'YaMusic'), (b'yandex-music-mod', b'yamusic')]:
        data = data.replace(old, new)
    return data


def apply(data, edits):
    """Offsets refer to the branded input, never to an earlier edit."""
    parts, pos = [], 0
    for edit in edits:
        start, end = edit['start'], edit['end']
        if not pos <= start <= end <= len(data):
            raise ValueError('Overlapping or invalid edit')
        parts.append(data[pos:start])
        if 'source' in edit:
            path = (ROOT / edit['source']).resolve()
            if path.parent != ROOT / 'src':
                raise ValueError('Unexpected source location')
            parts.append(path.read_bytes())
        else:
            parts.append(edit['text'].encode())
        pos = end
    return b''.join(parts) + data[pos:]


def entries(tree, prefix=''):
    for name, node in tree['files'].items():
        if 'files' in node:
            yield from entries(node, prefix + name + '/')
        elif 'offset' in node:
            yield prefix + name, node


def parse(data):
    size, length = struct.unpack_from('<II', data, 8)
    tree = json.loads(data[16:16 + length])
    return tree, 12 + size


def sources(base, release=False):
    data = base.read_bytes()
    if sha(data) != BASE:
        raise ValueError('Unsupported input ASAR. Check the SHA-256 in README.md')
    tree, start = parse(data)
    files = dict(entries(tree))
    changes = json.loads((ROOT / 'src/changes.json').read_text())
    output = {}
    for key, spec in changes.items():
        node = files[key.replace('app/yaMusic/', 'app/yandexMusicMod/')]
        offset = start + int(node['offset'])
        original = data[offset:offset + node['size']]
        if sha(original) != spec['input']:
            raise ValueError('Bad input: ' + key)
        result = apply(brand(original), spec['edits'])
        if release and sha(result) != spec['output']:
            raise ValueError('Unexpected release content: ' + key)
        if key.endswith('.js'):
            subprocess.run(['node', '--check'], input=result, check=True)
        output[key] = result
    return output


def assemble(template, changes, expected=None):
    data = template.read_bytes()
    tree, start = parse(data)
    app = tree['files']['app']['files']
    if 'yandexMusicMod' in app:
        modules = tree["files"]["node_modules"]["files"]
        modules["@rollup"] = {"unpacked": True, **modules["@rollup"]}
        # Match the release ordering of external native modules.
        rollup = modules["@rollup"]["files"]["rollup-linux-x64-gnu"]
        for group in (rollup, modules["ffmpeg-static"]):
            group["files"] = {name: {"unpacked": True, **item}
                              for name, item in sorted(group["files"].items(), reverse=True)}
        app['yaMusic'] = app.pop('yandexMusicMod')
    fields = dict(entries(tree))
    if not changes.keys() <= fields.keys():
        raise ValueError('Missing target files')
    stream = bytearray()
    for key, node in sorted(fields.items(), key=lambda pair: int(pair[1]['offset'])):
        offset = start + int(node['offset'])
        original = data[offset:offset + node['size']]
        meta = node['integrity']
        if sha(original) != meta['hash']:
            raise ValueError('Corrupt file: ' + key)
        chunk = changes.get(key, original)
        if key in changes:
            size = meta['blockSize']
            meta.update(hash=sha(chunk), blocks=[sha(chunk[i:i + size])
                        for i in range(0, len(chunk), size)])
        node.update(offset=str(len(stream)), size=len(chunk))
        stream.extend(chunk)
    header = json.dumps(tree, ensure_ascii=False, separators=(',', ':')).encode()
    pad = (-len(header)) % 4
    n = len(header) + pad
    result = struct.pack('<4I', 4, n + 8, n + 4, len(header)) + header + bytes(pad) + stream
    digest = sha(result)
    if expected and digest != expected:
        raise ValueError('Unexpected archive checksum: ' + digest)
    print(template.name, digest)
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('base', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--release', action='store_true')
    args = parser.parse_args()
    patched = assemble(args.base, sources(args.base, args.release), LINUX if args.release else None)
    args.output.parent.mkdir(exist_ok=True, parents=True)
    with args.output.open('xb') as dest:
        dest.write(patched)

