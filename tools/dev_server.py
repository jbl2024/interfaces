"""Build and serve dist/ with automatic browser reload."""

import argparse
import hashlib
import io
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
from threading import Event, Thread
from urllib.parse import urlsplit

REVISION_PATH = "/__interfaces_dev_revision"
WATCH_DIRS = ("assets", "content", "templates", "showroom", "docs", "src")

try:
    import build_specimens
except ImportError:
    from tools import build_specimens


def revision(root):
    """Detect edits, additions and deletions without watching editor/Git files."""
    root = Path(root)
    paths = list(root.glob("*.html")) + [root / name for name in
                                        ("README.md", "AGENTS.md", "LICENSE.txt", "robots.txt", "sitemap.xml")]
    for directory in WATCH_DIRS:
        paths.extend(path for path in (root / directory).rglob("*") if path.is_file())
    digest = hashlib.sha256()
    for path in sorted(paths):
        rel = path.relative_to(root).as_posix()
        # Committed snapshots are generated from src/ + content/; never watch them.
        if rel == "assets/catalog.js" or build_specimens.is_snapshot(root, rel):
            continue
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
    def log_request(self, *args, **kwargs):
        if not re.fullmatch(r'/[a-f0-9]{32}\.txt', urlsplit(self.path).path):
            super().log_request(*args, **kwargs)

    def guess_type(self, path):
        # SimpleHTTPRequestHandler sends no charset for text/* (markdown
        # included), so browsers decode UTF-8 files as Latin-1 and show
        # mojibake. Declare UTF-8 for every text-ish type we serve.
        content_type = super().guess_type(path)
        base = content_type.split(";")[0].strip().lower()
        textual = (base.startswith("text/") or base in (
            "application/javascript", "application/json", "application/xml",
            "image/svg+xml"))
        if textual and "charset" not in content_type.lower():
            return f"{content_type}; charset=utf-8"
        return content_type

    def current_revision(self):
        if hasattr(self.server, "published"):
            return self.server.published
        return revision(self.directory)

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
            content = json.dumps({"revision": self.current_revision()}).encode()
            return self.send_bytes(content, "application/json")
        path = Path(self.translate_path(self.path))
        if path.is_dir():
            # Preserve the native server's trailing-slash redirect.
            if not urlsplit(self.path).path.endswith("/"):
                return super().send_head()
            path = path / "index.html"
        if path.suffix == ".html" and path.is_file():
            current = self.current_revision()
            html = path.read_text(encoding="utf-8")
            script = reload_script(current)
            if re.search(r"</body\s*>", html, re.I):
                html = re.sub(r"</body\s*>", lambda match: script + match[0], html, count=1, flags=re.I)
            else:
                html += script
            return self.send_bytes(html.encode(), "text/html; charset=utf-8")
        return super().send_head()


def watch(root, server, stop, build):
    # Publish a new revision only after the complete site builds successfully.
    last = server.published
    while not stop.wait(0.7):
        try:
            current = revision(root)
            if current == last:
                continue
            last = current
            build(root)
            server.published = current
            print("Rebuilt dist/.", flush=True)
        except (OSError, ValueError, TypeError, KeyError) as error:
            print(f"Build failed: {error}. Watching for fixes.", flush=True)


def main():
    from build_site import build

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    current = revision(root)
    build(root)
    server = ThreadingHTTPServer((args.host, args.port), partial(Handler, directory=str(root / 'dist')))
    server.published = current
    stop = Event()
    Thread(target=watch, args=(root, server, stop, build), daemon=True).start()
    print(f"Serving Interfaces with browser reload on port {args.port}. Stop with Ctrl+C.", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        stop.set()
        server.server_close()


if __name__ == "__main__":
    main()
