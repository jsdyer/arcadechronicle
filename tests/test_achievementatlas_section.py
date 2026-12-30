"""Check the published section using its own builder and packaged assets."""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SECTION = ROOT / "merged/achievementatlas"


class SectionTests(unittest.TestCase):
    def test_section_navigation_and_analytics(self):
        self.assertIn('href="./achievementatlas/', (ROOT / "web/index.html").read_text())
        with tempfile.TemporaryDirectory() as temp:
            site = Path(temp)
            for name in ("scripts", "web"):
                shutil.copytree(SECTION / name, site / name)
            for name in ("tool.json", "README.md"):
                shutil.copyfile(SECTION / name, site / name)
            subprocess.run([sys.executable, "scripts/build.py"], cwd=site, check=True)
            dist = site / "dist"
            page = (dist / "index.html").read_text()
            self.assertIn('rel="canonical" href="https://coolcode.ca/arcadechronicle/achievementatlas/"', page)
            self.assertIn('id="parent-tool" href="/arcadechronicle/"', page)
            self.assertIn('data-tool-id="achievementatlas"', page)
            self.assertEqual(page.count("/assets/tool-metrics.js"), 1)
            self.assertIn("github.com/jsdyer/arcadechronicle/tree/main/merged/achievementatlas", page)
            for asset in (SECTION / "web").rglob("*"):
                if asset.is_file() and asset.name != "index.html":
                    copy = dist / asset.relative_to(SECTION / "web")
                    self.assertEqual(copy.read_bytes(), asset.read_bytes(), asset.name)

    def test_featured_sets_have_the_right_game_and_platform(self):
        data = json.loads((SECTION / "web/library.json").read_text())
        games = {game["id"]: (game["name"], game["system"]) for game in data["games"]}
        self.assertEqual(games[11943], ("Donkey Kong", 27))
        self.assertEqual(games[1466], ("Donkey Kong", 7))
        self.assertEqual(games[1491], ("Pac-Man", 7))
        self.assertEqual(games[719], ("Pac-Man", 4))
