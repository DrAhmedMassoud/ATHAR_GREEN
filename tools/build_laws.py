#!/usr/bin/env python3
"""توليد شبكة بطاقات التشريعات في laws.html من data/laws-catalog.json.

الاستخدام:
    python tools/build_laws.py           # يعيد كتابة laws.html بين العلامتين LAWS:BEGIN / LAWS:END
    python tools/build_laws.py --check   # يفحص فقط أن laws.html مطابق للملف (للاختبارات والنشر)

عدّل التشريعات في data/laws-catalog.json ثم شغّل الأمر؛ لا تعدّل البطاقات داخل laws.html يدويًا
لأن التوليد التالي سيستبدلها.
"""
from __future__ import annotations

import html
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "laws-catalog.json"
PAGE = ROOT / "laws.html"
BEGIN = "<!-- LAWS:BEGIN (مولَّد من data/laws-catalog.json بواسطة tools/build_laws.py — لا تعدّل يدويًا) -->"
END = "<!-- LAWS:END -->"

# رموز تُكتب في HTML كأسماء كيانات (للحفاظ على المصدر كما هو)
ENTITIES = {"–": "&ndash;", "↗": "&nearrow;"}


def enc(text: str, attr: bool = False) -> str:
    out = html.escape(text, quote=attr)
    for ch, ent in ENTITIES.items():
        out = out.replace(ch, ent)
    return out


def render_action(c: dict) -> str:
    act = c["action"]
    if act["type"] == "pdf":
        return (
            '<div class="law-card-actions">\n'
            f'<button class="button button-primary js-preview-pdf" data-file="{enc(act["file"], True)}" '
            f'data-title="{enc(act["previewTitle"], True)}" type="button">{enc(act["button"])}</button>\n'
            f'<a class="resource-text-link" download="" href="{enc(act["file"], True)}">{enc(act["download"])}</a>\n'
            '</div>'
        )
    if act["type"] == "link":
        return (
            '<div class="law-card-actions">\n'
            f'<a class="{enc(act["class"], True)}" href="{enc(act["href"], True)}" rel="noopener" target="_blank">{enc(act["text"])}</a>\n'
            '</div>'
        )
    raise ValueError(f"نوع إجراء غير معروف: {act['type']}")


def render_card(c: dict) -> str:
    meta = "".join(f"<span>{enc(m)}</span>" for m in c["meta"])
    grid = "".join(f"<div><dt>{enc(k)}</dt><dd>{enc(v)}</dd></div>" for k, v in c["details"])
    links = "".join(
        f'<a href="{enc(l["href"], True)}" rel="noopener" target="_blank">{enc(l["text"])}</a>' for l in c["links"]
    )
    return (
        f'<article class="law-card" data-category="{enc(c["category"], True)}" data-search="{enc(c["search"], True)}">\n'
        f'<div class="law-card-top"><span class="law-kind">{enc(c["kind"])}</span><span class="law-year">{enc(c["year"])}</span></div>\n'
        f'<div aria-hidden="true" class="law-card-icon {enc(c["iconClass"], True)}">{enc(c["icon"])}</div>\n'
        f'<h3>{enc(c["title"])}</h3>\n'
        f'<p>{enc(c["description"])}</p>\n'
        f'<div class="law-card-meta">{meta}</div>\n'
        f'<details class="law-meta-details"><summary>{enc(c["summary"])}</summary>'
        f'<dl class="law-meta-grid">{grid}</dl>'
        f'<p class="law-meta-note">{enc(c["note"])}</p>'
        f'<div class="law-meta-links">{links}</div></details>'
        f'{render_action(c)}\n</article>'
    )



CHANGES_JS = ROOT / "assets" / "law-changes-data.js"
_FIELD_KEYS = {
    "issuer": ["الجهة المصدرة", "جهة الإصدار", "الجهة", "الجهة المودع لديها"],
    "issued": ["تاريخ الإصدار", "تاريخ الوثيقة / العدد", "تاريخ الإصدار والنشر والسريان", "تاريخ الإصدار والنشر", "تاريخ الإصدار والنشر والسريان"],
    "published": ["تاريخ النشر", "النشر"],
    "effective": ["تاريخ السريان", "السريان"],
    "status": ["الحالة في السجل", "الحالة"],
}
_REL_KEYS = ["التعديلات والارتباطات", "التعديلات", "التعديلات/العلاقة", "التعديلات الظاهرة بصفحة EEAA", "آخر تعديل ظاهر بصفحة المصدر", "الإلغاء", "الارتباط التشريعي"]


def changes_items(cards: list[dict]) -> list[dict]:
    out = []
    for c in cards:
        det = {k: v for k, v in c["details"]}
        row = {"title": c["title"], "kind": c["kind"], "category": c["category"]}
        for field, keys in _FIELD_KEYS.items():
            row[field] = next((det[k] for k in keys if det.get(k)), "")
        row["relations"] = [[k, det[k]] for k in _REL_KEYS if det.get(k)]
        act = c["action"]
        row["href"] = act.get("file") if act["type"] == "pdf" else act.get("href", "")
        out.append(row)
    return out


def render_changes_js(cards: list[dict]) -> str:
    payload = json.dumps(changes_items(cards), ensure_ascii=False, indent=0)
    return ("/* مولَّد من data/laws-catalog.json بواسطة tools/build_laws.py — لا تعدّل يدويًا. يغذّي صفحة سجل تغييرات القوانين. */\n"
            f"window.ATHAR_LAW_CHANGES = {payload};\n")


def render_grid(cards: list[dict]) -> str:
    return '<div class="law-grid" id="lawGrid">\n' + "\n".join(render_card(c) for c in cards) + "\n</div>\n"


def load_cards() -> list[dict]:
    return json.loads(DATA.read_text(encoding="utf-8"))["items"]


def splice(page: str, grid: str) -> str:
    if BEGIN in page and END in page:
        a = page.index(BEGIN) + len(BEGIN)
        b = page.index(END)
        return page[:a] + "\n" + grid + page[b:]
    raise SystemExit("لم أجد علامتي LAWS:BEGIN / LAWS:END في laws.html")


def check() -> list[str]:
    try:
        expected = splice(PAGE.read_text(encoding="utf-8"), render_grid(load_cards()))
    except (OSError, ValueError, KeyError, json.JSONDecodeError) as exc:
        return [f"تعذر فحص laws.html مقابل data/laws-catalog.json: {exc}"]
    errors = []
    if expected != PAGE.read_text(encoding="utf-8"):
        errors.append("laws.html غير مطابق لـ data/laws-catalog.json — شغّل: python tools/build_laws.py")
    try:
        if render_changes_js(load_cards()) != CHANGES_JS.read_text(encoding="utf-8"):
            errors.append("assets/law-changes-data.js غير مطابق لـ data/laws-catalog.json — شغّل: python tools/build_laws.py")
    except OSError:
        errors.append("assets/law-changes-data.js غير موجود — شغّل: python tools/build_laws.py")
    return errors


def main() -> int:
    if "--check" in sys.argv:
        errors = check()
        for e in errors:
            print(e)
        return 1 if errors else 0
    PAGE.write_text(splice(PAGE.read_text(encoding="utf-8"), render_grid(load_cards())), encoding="utf-8")
    CHANGES_JS.write_text(render_changes_js(load_cards()), encoding="utf-8")
    print(f"تم توليد {len(load_cards())} بطاقة في laws.html")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
