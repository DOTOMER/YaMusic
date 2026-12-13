import json
import unittest
from pathlib import Path

from patch import ROOT, apply, brand


class PatchTests(unittest.TestCase):
    def test_offsets(self):
        edits = [dict(start=0, end=0, text='А'), dict(start=1, end=3, text='X')]
        self.assertEqual(apply(b'abcd', edits), 'АaXd'.encode())

    def test_reject_overlap(self):
        with self.assertRaises(ValueError):
            apply(b'abc', [dict(start=1, end=3, text=''), dict(start=2, end=3, text='')])

    def test_reject_outside_path(self):
        with self.assertRaises(ValueError):
            apply(b'', [dict(start=0, end=0, source='README.md')])

    def test_names(self):
        self.assertEqual(brand(b'YandexMusicMod/yandexMusicMod'), b'YaMusic/yaMusic')

    def test_manifest(self):
        changes = json.loads((ROOT / 'src/changes.json').read_text())
        used = set()
        for key, spec in changes.items():
            pos = 0
            for edit in spec['edits']:
                self.assertLessEqual(pos, edit['start'], key)
                self.assertLessEqual(edit['start'], edit['end'], key)
                self.assertNotEqual('source' in edit, 'text' in edit)
                if 'source' in edit:
                    used.add(ROOT / edit['source'])
                pos = edit['end']
        self.assertEqual(used, set((ROOT / 'src').glob('*.js')) | set((ROOT / 'src').glob('*.css')))
