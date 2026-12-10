#!/usr/bin/env python3
"""Deterministic static checks for the Foundation GitHub Pages site."""

from __future__ import annotations

import html.parser
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SITE_DIR = REPO_ROOT / "site"


class SiteHTMLParser(html.parser.HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.duplicate_ids: list[str] = []
        self.hrefs: list[str] = []
        self.srcs: list[str] = []
        self.srcsets: list[str] = []
        self.imgs_missing_alt: list[str] = []
        self.meta_props: dict[str, str] = {}
        self.has_title = False
        self._in_title = False
        self.title_text = ""

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v or "") for k, v in attrs}
        el_id = attr_map.get("id")
        if el_id:
            if el_id in self.ids:
                self.duplicate_ids.append(el_id)
            self.ids.add(el_id)

        if "href" in attr_map:
            self.hrefs.append(attr_map["href"])
        if "src" in attr_map:
            self.srcs.append(attr_map["src"])
        if "srcset" in attr_map:
            for item in attr_map["srcset"].split(","):
                url = item.strip().split(" ")[0]
                if url:
                    self.srcsets.append(url)
        if tag == "img":
            is_decorative = attr_map.get("aria-hidden") == "true" and "alt" in attr_map and attr_map["alt"] == ""
            if not is_decorative and ("alt" not in attr_map or not attr_map["alt"].strip()):
                self.imgs_missing_alt.append(attr_map.get("src", "<unknown>"))
        if tag == "meta":
            key = attr_map.get("property") or attr_map.get("name")
            if key and attr_map.get("content"):
                self.meta_props[key] = attr_map["content"]
        if tag == "title":
            self._in_title = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._in_title = False

    def handle_data(self, data: str) -> None:
        if self._in_title:
            self.title_text += data
            if self.title_text.strip():
                self.has_title = True


def check_local_ref(html_file: Path, ref: str, errors: list[str], all_ids: set[str]) -> None:
    if not ref or ref.startswith(("https://", "http://", "mailto:", "tel:", "data:", "javascript:")):
        return
    if ref.startswith("#"):
        target_id = ref[1:]
        if target_id and target_id not in all_ids:
            errors.append(f"{html_file.name}: broken in-page anchor '{ref}'")
        return
    if ref.startswith("/"):
        errors.append(
            f"{html_file.name}: root-absolute asset/link '{ref}' breaks /fdn-website/ subpath portability"
        )
        return
    clean = ref.split("#", 1)[0].split("?", 1)[0]
    if not clean:
        return
    resolved = (html_file.parent / clean).resolve()
    if not resolved.exists():
        errors.append(f"{html_file.name}: missing local reference '{ref}'")


def main() -> int:
    errors: list[str] = []

    # 1. No CNAME file anywhere in repo or site
    for cname in REPO_ROOT.rglob("CNAME"):
        if ".git" not in cname.parts:
            errors.append(f"Forbidden CNAME file present: {cname.relative_to(REPO_ROOT)}")

    # 2. Required core files
    for rel in (
        "site/.nojekyll",
        "site/index.html",
        "site/404.html",
        "site/favicon.svg",
        "site/css/styles.css",
        "site/js/app.js",
        "site/assets/og-card.png",
        "site/assets/brand/foundation-diamond.svg",
        ".github/workflows/pages.yml",
    ):
        if not (REPO_ROOT / rel).is_file():
            errors.append(f"Missing required file: {rel}")

    # 3. Validate HTML files
    for html_file in sorted(SITE_DIR.glob("*.html")):
        text = html_file.read_text(encoding="utf-8")
        parser = SiteHTMLParser()
        parser.feed(text)

        if not parser.has_title:
            errors.append(f"{html_file.name}: missing <title>")
        for dup in parser.duplicate_ids:
            errors.append(f"{html_file.name}: duplicate element id '{dup}'")
        for img in parser.imgs_missing_alt:
            errors.append(f"{html_file.name}: <img> missing non-empty alt text ({img})")
        for ref in parser.hrefs + parser.srcs + parser.srcsets:
            check_local_ref(html_file, ref, errors, parser.ids)

        if html_file.name == "index.html":
            for req_meta in ("description", "og:title", "og:description", "og:image", "og:url", "twitter:card"):
                if req_meta not in parser.meta_props:
                    errors.append(f"index.html: missing required meta tag '{req_meta}'")

    # 4. Validate CSS relative url(...) references
    css_file = SITE_DIR / "css/styles.css"
    if css_file.is_file():
        css_text = css_file.read_text(encoding="utf-8")
        for match in re.finditer(r'url\(["\']?([^)"\']+)["\']?\)', css_text):
            ref = match.group(1)
            if ref.startswith(("data:", "http://", "https://")):
                continue
            if ref.startswith("/"):
                errors.append(f"styles.css: root-absolute url('{ref}') breaks subpath hosting")
            elif not (css_file.parent / ref).resolve().exists():
                errors.append(f"styles.css: missing url target '{ref}'")

    # 5. Validate JS screenshot data references exist
    js_file = SITE_DIR / "js/app.js"
    if js_file.is_file():
        js_text = js_file.read_text(encoding="utf-8")
        for match in re.finditer(r'\./assets/[A-Za-z0-9._/-]+', js_text):
            rel = match.group(0)
            if not (SITE_DIR / rel).resolve().exists():
                errors.append(f"app.js: missing referenced asset '{rel}'")

    if errors:
        print("Static validation FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print("Static validation PASSED: all assets, anchors, alt tags, meta tags, and subpath rules verified.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
