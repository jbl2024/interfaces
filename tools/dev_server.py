"""Optional development server with browser reload; Python standard library only."""

import argparse
import hashlib
import io
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
from urllib.parse import urlsplit

REVISION_PATH = "/__interfaces_dev_revision"
WATCH_DIRS = ("assets", "styles", "journal", "showroom", "docs")


def revision(root):
    """Detect edits, additions and deletions without watching editor/Git files."""
    root = Path(root)
    paths = list(root.glob("*.html")) + [root / "README.md"]
    for directory in WATCH_DIRS:
        paths.extend(path for path in (root / directory).rglob("*") if path.is_file())
    digest = hashlib.sha256()
    for path in sorted(paths):
        if any(part.startswith(".") for part in path.relative_to(root).parts):
            continue
        try:
            stat = path.stat()
        except FileNotFoundError:
            continue
        digest.update(f"{path.relative_to(root)}:{stat.st_mtime_ns}:{stat.st_size}\n".encode())
    return digest.hexdigest()


def reload_script(current):
    return f"""<script data-interfaces-dev-reload>
(() => {{
  const initial = {json.dumps(current)};
  async function check() {{
    try {{
      const response = await fetch('{REVISION_PATH}', {{cache: 'no-store'}});
      if (response.ok && (await response.json()).revision !== initial) {{
        location.reload();
        return;
      }}
    }} catch {{ /* Retry when the local development server returns. */ }}
    setTimeout(check, 1000);
  }}
  setTimeout(check, 1000);
}})();
</script>"""


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_bytes(self, content, content_type):
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        return io.BytesIO(content)

    def send_head(self):
        if urlsplit(self.path).path == REVISION_PATH:
            content = json.dumps({"revision": revision(self.directory)}).encode()
            return self.send_bytes(content, "application/json")
        path = Path(self.translate_path(self.path))
        if path.is_dir():
            # Preserve the native server's trailing-slash redirect.
            if not urlsplit(self.path).path.endswith("/"):
                return super().send_head()
            path = path / "index.html"
        if path.suffix == ".html" and path.is_file():
            current = revision(self.directory)
            html = path.read_text(encoding="utf-8")
            script = reload_script(current)
            if re.search(r"</body\s*>", html, re.I):
                html = re.sub(r"</body\s*>", lambda match: script + match[0], html, count=1, flags=re.I)
            else:
                html += script
            return self.send_bytes(html.encode(), "text/html; charset=utf-8")
        return super().send_head()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    server = ThreadingHTTPServer((args.host, args.port), partial(Handler, directory=str(root)))
    print(f"Serving Interfaces with browser reload on port {args.port}. Stop with Ctrl+C.", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
