import datetime
import json
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'assets/catalog.js').read_text().split(' = ', 1)[1].rstrip(';\n'))
ENTRIES = [e for e in DATA['search'] if e['kind'] == 'Journal']


class JournalPublicationTests(unittest.TestCase):
    def test_dates_routes_and_aliases(self):
        sitemap = (ROOT / 'sitemap.xml').read_text()
        for entry in ENTRIES:
            datetime.date.fromisoformat(entry['published'])
            self.assertEqual(entry['url'], f"journal/{entry['published']}-{entry['slug']}.html")
            src = (ROOT / entry['url']).read_text()
            self.assertIn(f'<time datetime="{entry["published"]}">', src)
            self.assertIn(f'property="article:published_time" content="{entry["published"]}"', src)
            self.assertNotIn('journal-alias', src)
            self.assertIn(entry['url'], sitemap)
            if entry.get('legacyUrl'):
                alias = (ROOT / entry['legacyUrl']).read_text()
                self.assertIn(f'content="0;url={Path(entry["url"]).name}"', alias)
                self.assertIn('name="journal-alias"', alias)
                self.assertNotIn('/'+entry['legacyUrl']+'<', sitemap)

    def test_index_is_newest_first_and_complete(self):
        src = (ROOT / 'journal.html').read_text()
        dates = re.findall(r'<time datetime="([^"]+)">', src)
        self.assertEqual(dates, sorted((e['published'] for e in ENTRIES), reverse=True))
        for entry in ENTRIES:
            self.assertEqual(src.count(f'href="{entry["url"]}"'), 1)

    def test_article_assets_share_dated_slug(self):
        for entry in ENTRIES:
            src = (ROOT / entry['url']).read_text()
            assets = re.findall(r'(?:src|href)="\.\./assets/journal/([^"?#]+)"', src)
            for asset in assets:
                self.assertTrue(asset.startswith(f"{entry['published']}-{entry['slug']}/"), asset)
                self.assertTrue((ROOT / 'assets/journal' / asset).is_file())

    def test_every_entry_has_a_markdown_source(self):
        for entry in ENTRIES:
            source = ROOT / 'content/journal' / entry['slug'] / 'article.md'
            self.assertTrue(source.is_file(), str(source))
            text = source.read_text()
            self.assertTrue(text.startswith('---\n'), entry['slug'])
            for prop in ('title', 'description', 'category', 'published'):
                self.assertRegex(text, rf'(?m)^{prop}: ', entry['slug'])
            if entry.get('legacyUrl'):
                self.assertIn(f'legacy: "{Path(entry["legacyUrl"]).name}"', text, entry['slug'])


if __name__ == '__main__':
    unittest.main()
