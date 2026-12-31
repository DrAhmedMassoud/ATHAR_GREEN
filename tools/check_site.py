#!/usr/bin/env python3
"""Lightweight pre-deployment checks for the static Athar Green website."""
from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import re
import shutil
import subprocess
import sys
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = (
    "index.html",
    "readings.html",
    "group.html",
    "laws.html",
    "lectures.html",
    "activities-aspects.html",
    "carbon-footprint.html",
    "compliance-register.html",
    "iso-assistant.html",
    "about.html",
    "favicon.svg",
    "favicon.ico",
    "apple-touch-icon.png",
    "manifest.webmanifest",
    "assets/favicon-wave.js",
    "assets/about.css",
    "objectives.html",
    "corrective-actions.html",
    "internal-audit.html",
    "management-review.html",
    "assets/iso/engine.js",
    "assets/iso/logic.js",
    "assets/iso/pages.js",
    "assets/iso/hub.js",
    "assets/iso/iso.css",
    "assets/compliance-register.js",
    "assets/law-modal.js",
    "assets/header-two-rows.css",
    "assets/story/story.js",
    "assets/story/poster.webp",
    "assets/story.css",
    "assets/environmental-matrix.js",
    "monitoring-tools.js",
    "readings.js",
    "group.js",
)


class ReferenceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.references: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        for attr in ("src", "href", "poster"):
            value = values.get(attr)
            if value:
                self.references.append(value.strip())


def is_external(value: str) -> bool:
    parts = urlsplit(value)
    return bool(parts.scheme or parts.netloc) or value.startswith(("#", "/"))


def check_required_files() -> list[str]:
    return [f"Missing required file: {name}" for name in REQUIRED if not (ROOT / name).is_file()]


def check_html_references() -> list[str]:
    errors: list[str] = []
    for html_file in ROOT.rglob("*.html"):
        if any(part in {".git", ".github", "_site"} for part in html_file.parts):
            continue
        parser = ReferenceParser()
        try:
            parser.feed(html_file.read_text(encoding="utf-8"))
        except UnicodeDecodeError as exc:
            errors.append(f"Could not read UTF-8 HTML {html_file.relative_to(ROOT)}: {exc}")
            continue
        for ref in parser.references:
            if not ref or is_external(ref) or ref.lower() == "about:blank":
                continue
            clean_path = unquote(urlsplit(ref).path)
            if not clean_path:
                continue
            target = (html_file.parent / clean_path).resolve()
            try:
                target.relative_to(ROOT)
            except ValueError:
                errors.append(f"Reference escapes repository: {html_file.relative_to(ROOT)} -> {ref}")
                continue
            if not target.exists():
                errors.append(f"Broken local reference: {html_file.relative_to(ROOT)} -> {ref}")
    return errors


def check_css_references() -> list[str]:
    errors: list[str] = []
    pattern = re.compile(r"url\(\s*(['\"]?)(.*?)\1\s*\)", re.IGNORECASE)
    for css_file in ROOT.rglob("*.css"):
        if any(part in {".git", ".github", "_site"} for part in css_file.parts):
            continue
        source = css_file.read_text(encoding="utf-8", errors="replace")
        for raw in pattern.findall(source):
            ref = raw[1].strip()
            if not ref or is_external(ref) or ref.startswith("data:"):
                continue
            clean_path = unquote(urlsplit(ref).path)
            if not clean_path:
                continue
            target = (css_file.parent / clean_path).resolve()
            try:
                target.relative_to(ROOT)
            except ValueError:
                errors.append(f"CSS reference escapes repository: {css_file.relative_to(ROOT)} -> {ref}")
                continue
            if not target.exists():
                errors.append(f"Broken CSS asset: {css_file.relative_to(ROOT)} -> {ref}")
    return errors


def check_javascript() -> list[str]:
    node = shutil.which("node")
    if not node:
        return ["Node.js was not found; JavaScript syntax checks were skipped."]
    errors: list[str] = []
    for js_file in ROOT.rglob("*.js"):
        if any(part in {".git", ".github", "_site"} for part in js_file.parts):
            continue
        result = subprocess.run(
            [node, "--check", str(js_file)],
            capture_output=True,
            text=True,
            check=False,
        )
        if result.returncode:
            details = (result.stderr or result.stdout).strip()
            errors.append(f"JavaScript syntax error in {js_file.relative_to(ROOT)}:\n{details}")
    return errors


def check_laws_in_sync() -> list[str]:
    """laws.html يجب أن يطابق data/laws-catalog.json (المصدر الوحيد لبطاقات التشريعات)."""
    sys.path.insert(0, str(ROOT / "tools"))
    import build_laws  # noqa: E402
    return build_laws.check()


def check_nav_consistency() -> list[str]:
    """كل صفحات الموقع الرئيسية لازم تعرض نفس تبويبات الهيدر (كان تبويب «الأنشطة» يختفي من التشريعات)."""
    import re
    sets: dict[str, list[str]] = {}
    for page in sorted(ROOT.glob("*.html")):
        m = re.search(r'<nav[^>]*id="primaryNav"[^>]*>(.*?)</nav>', page.read_text(encoding="utf-8"), re.S)
        if m:
            sets[page.name] = re.findall(r'href="([^"]+)"', m.group(1))
    if not sets:
        return []
    ref_name, ref = next(iter(sets.items()))
    return [f"Header tabs in {n} differ from {ref_name}: {sorted(set(ref) ^ set(v))}" for n, v in sets.items() if v != ref]


def main() -> int:
    errors = check_required_files() + check_html_references() + check_css_references() + check_laws_in_sync() + check_nav_consistency()
    js_errors = check_javascript()
    skipped = len(js_errors) == 1 and js_errors[0].startswith("Node.js was not found")
    if not skipped:
        errors += js_errors
    if errors:
        print("Athar Green validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1
    print("Athar Green validation passed.")
    print("- Required application pages and core data files are present.")
    print("- Local HTML and CSS asset references are valid.")
    if skipped:
        print("- JavaScript syntax check skipped because Node.js is unavailable.")
    else:
        print("- JavaScript syntax checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
