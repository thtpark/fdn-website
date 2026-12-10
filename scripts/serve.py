#!/usr/bin/env python3
"""Serve ./site locally under /fdn-website/ to mirror GitHub Pages hosting."""

from __future__ import annotations

import argparse
import functools
import http.server
import os
import posixpath
import socketserver
import urllib.parse
from pathlib import Path

BASE_PATH = "/fdn-website"
REPO_ROOT = Path(__file__).resolve().parent.parent
SITE_DIR = REPO_ROOT / "site"


class SubpathHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, base_path: str = BASE_PATH, **kwargs):
        self.base_path = base_path.rstrip("/")
        super().__init__(*args, directory=str(SITE_DIR), **kwargs)

    def translate_path(self, path: str) -> str:
        parsed = urllib.parse.urlsplit(path)
        req_path = parsed.path
        if self.base_path:
            if req_path == self.base_path:
                req_path = "/"
            elif req_path.startswith(self.base_path + "/"):
                req_path = req_path[len(self.base_path):]
            else:
                return str(SITE_DIR / "__not_found__")
        clean = posixpath.normpath(urllib.parse.unquote(req_path))
        parts = [p for p in clean.split("/") if p and p not in (".", "..")]
        target = SITE_DIR
        for part in parts:
            target = target / part
        return str(target)

    def do_GET(self) -> None:
        parsed = urllib.parse.urlsplit(self.path)
        if self.base_path and parsed.path in ("", "/"):
            self.send_response(302)
            self.send_header("Location", self.base_path + "/")
            self.end_headers()
            return
        if self.base_path and parsed.path == self.base_path:
            self.send_response(301)
            self.send_header("Location", self.base_path + "/")
            self.end_headers()
            return
        local_path = Path(self.translate_path(self.path))
        if local_path.is_dir():
            if not parsed.path.endswith("/"):
                self.send_response(301)
                self.send_header("Location", parsed.path + "/")
                self.end_headers()
                return
            if not (local_path / "index.html").is_file():
                self.serve_404()
                return
        elif not local_path.is_file():
            self.serve_404()
            return
        super().do_GET()

    def serve_404(self) -> None:
        custom_404 = SITE_DIR / "404.html"
        if custom_404.is_file():
            body = custom_404.read_bytes()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            self.send_error(404, "Not found")

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


def main() -> None:
    parser = argparse.ArgumentParser(description="Preview Foundation website under /fdn-website/")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=4173, help="Bind port (default: 4173)")
    parser.add_argument(
        "--base-path",
        default=BASE_PATH,
        help="Subpath mount prefix (default: /fdn-website; pass '' for root domain preview)",
    )
    args = parser.parse_args()

    handler = functools.partial(SubpathHandler, base_path=args.base_path)
    with ReusableTCPServer((args.host, args.port), handler) as httpd:
        prefix = args.base_path.rstrip("/") + "/" if args.base_path else "/"
        print(f"Serving {SITE_DIR} at http://{args.host}:{args.port}{prefix}", flush=True)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")


if __name__ == "__main__":
    main()
