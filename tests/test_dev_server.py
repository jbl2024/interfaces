"""Development HTTP responses, tested without opening a network port."""

import io
from contextlib import redirect_stderr
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from tools.dev_server import Handler, REVISION_PATH, revision


class Request:
    def __init__(self, path, method="GET"):
        self.input = io.BytesIO(f"{method} {path} HTTP/1.0\r\n\r\n".encode())
        self.output = bytearray()

    def makefile(self, *args):
        return self.input

    def sendall(self, data):
        self.output.extend(data)


class QuietHandler(Handler):
    def log_message(self, *args):
        pass


class DevServerTests(unittest.TestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "index.html").write_text("<html><body>Home</body></html>")
        (self.root / "assets").mkdir()
        (self.root / "assets/site.css").write_text("body{color:black}")

    def request(self, path, method="GET"):
        request = Request(path, method)
        QuietHandler(request, ("127.0.0.1", 1234), object(), directory=str(self.root))
        headers, body = bytes(request.output).split(b"\r\n\r\n", 1)
        return headers.decode(), body

    def test_html_injection_without_source_changes(self):
        original = (self.root / "index.html").read_bytes()
        headers, body = self.request("/?example=1")
        self.assertIn("200 OK", headers)
        self.assertIn("Cache-Control: no-store", headers)
        self.assertIn(b"data-interfaces-dev-reload", body)
        self.assertIn(revision(self.root).encode(), body)
        self.assertTrue(body.endswith(b"</body></html>"))
        self.assertEqual((self.root / "index.html").read_bytes(), original)

    def test_revision_tracks_edits_additions_and_deletions(self):
        def current():
            headers, body = self.request(REVISION_PATH)
            self.assertIn("application/json", headers)
            return json.loads(body)["revision"]

        first = current()
        (self.root / "assets/site.css").write_text("body{color:white}")
        second = current()
        self.assertNotEqual(first, second)
        extra = self.root / "new.html"
        extra.write_text("New page")
        third = current()
        self.assertNotEqual(second, third)
        extra.unlink()
        self.assertEqual(current(), second)
        (self.root / ".env").write_text("ignored")
        self.assertEqual(current(), second)

    def test_assets_head_and_missing_paths(self):
        headers, body = self.request("/assets/site.css")
        self.assertIn("200 OK", headers)
        self.assertEqual(body, b"body{color:black}")
        headers, body = self.request("/", "HEAD")
        self.assertIn("200 OK", headers)
        self.assertEqual(body, b"")
        headers, _ = self.request("/missing.html")
        self.assertIn("404", headers)

    def test_verification_path_omitted_from_access_log(self):
        key = 'b' * 32
        with redirect_stderr(io.StringIO()) as log:
            for exists in (False, True):
                if exists:
                    (self.root / (key + '.txt')).write_text(key)
                Handler(Request('/' + key + '.txt'), ('127.0.0.1', 1234), object(),
                        directory=str(self.root))
        self.assertNotIn(key, log.getvalue())

    def test_text_assets_declare_utf8(self):
        # Markdown guides are UTF-8; without a declared charset browsers
        # decode them as Latin-1 and show mojibake.
        (self.root / "docs").mkdir()
        (self.root / "docs/guide.md").write_text("# Titre — étude·", encoding="utf-8")
        (self.root / "assets/pixel.png").write_bytes(b"\x89PNG\r\n\x1a\n")
        headers, body = self.request("/docs/guide.md")
        self.assertIn("200 OK", headers)
        self.assertIn("text/markdown; charset=utf-8", headers)
        self.assertEqual(body, "# Titre — étude·".encode("utf-8"))
        headers, _ = self.request("/assets/site.css")
        self.assertIn("text/css; charset=utf-8", headers)
        headers, _ = self.request("/assets/pixel.png")
        self.assertIn("image/png", headers)
        self.assertNotIn("charset", headers.lower())


if __name__ == "__main__":
    unittest.main()
