#!/usr/bin/env python3
"""Check every evidence card and build data/index.json.

Run from the repo root:  python3 tools/build.py
Exits non-zero, publishing nothing new, if any card breaks a rule.
"""
import json, sys, re, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
THEMES = {t["id"] for t in json.loads((DATA / "themes.json").read_text("utf-8"))}
STALE_YEARS = 2
BI = ("zh", "en")
ID_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def bilingual(obj, where, errs):
    if not isinstance(obj, dict) or any(not str(obj.get(k, "")).strip() for k in BI):
        errs.append(f"{where}: needs both zh and en text")


def check(card, path):
    e = []
    if not ID_RE.match(card.get("id", "")):
        e.append("id: lowercase words joined by hyphens")
    if path.stem != card.get("id"):
        e.append("file name must match id")
    for k in ("published", "updated"):
        if not DATE_RE.match(str(card.get(k, ""))):
            e.append(f"{k}: YYYY-MM-DD")
    rel = card.get("related", [])
    if not isinstance(rel, list) or not 2 <= len(rel) <= 4:
        e.append("related: 2 to 4 links")
    elif any(not isinstance(r, dict) or r.get("kind") not in ("support", "compare", "other-side") or not ID_RE.match(str(r.get("id", ""))) for r in rel):
        e.append("related: each needs id and kind (support, compare or other-side)")
    if "inForce" in card and not isinstance(card["inForce"], bool):
        e.append("inForce: true or false")
    if not isinstance(card.get("dataYear"), int):
        e.append("dataYear: the year the figures describe")
    if card.get("scope") not in ("sg", "intl"):
        e.append("scope: sg or intl")
    th = card.get("themes") or []
    if not th or any(t not in THEMES for t in th):
        e.append(f"themes: one or more of {sorted(THEMES)}")
    if not card.get("use") or any(u not in ("Q1", "Q4") for u in card["use"]):
        e.append("use: Q1 and/or Q4")
    for k in ("title", "background", "useFor", "careful"):
        bilingual(card.get(k), k, e)
    srcs = card.get("sources") or []
    if not srcs:
        e.append("sources: at least one")
    for i, s in enumerate(srcs):
        for k in ("publisher", "title", "date", "url", "accessed"):
            if not s.get(k):
                e.append(f"sources[{i}].{k} missing")
        if not str(s.get("url", "")).startswith("https://"):
            e.append(f"sources[{i}].url must be https")
    facts = card.get("facts") or []
    if not 3 <= len(facts) <= 6:
        e.append("facts: 3 to 6")
    for i, f in enumerate(facts):
        bilingual(f, f"facts[{i}]", e)
        if not f.get("source") or any(not isinstance(n, int) or n >= len(srcs) for n in f["source"]):
            e.append(f"facts[{i}].source: indexes into sources")
        for m in f.get("mark", []):
            if m not in f.get("zh", ""):
                e.append(f"facts[{i}].mark '{m}' not found in zh text")
    kinds = [s.get("kind") for s in card.get("sentences") or []]
    if "cite" not in kinds or "link" not in kinds:
        e.append("sentences: need a cite and a link sentence")
    for i, s in enumerate(card.get("sentences") or []):
        bilingual(s, f"sentences[{i}]", e)
        if s.get("claim") and s["claim"] not in s.get("zh", ""):
            e.append(f"sentences[{i}].claim not found in zh text")
    pts = card.get("points") or {}
    if not pts.get("for"):
        e.append("points.for: at least one")
    for side in ("for", "against"):
        for i, p in enumerate(pts.get(side, [])):
            bilingual(p, f"points.{side}[{i}]", e)
    if not 5 <= len(card.get("vocab") or []) <= 8:
        e.append("vocab: 5 to 8 terms")
    return e


def search_text(c):
    parts = [c["title"]["zh"], c["title"]["en"], c["background"]["zh"], c["background"]["en"]]
    parts += [f[k] for f in c["facts"] for k in BI]
    parts += [v[k] for v in c["vocab"] for k in BI]
    parts += [p[k] for side in ("for", "against") for p in c["points"].get(side, []) for k in BI]
    return " ".join(parts)


def main():
    errors, entries = {}, []
    this_year = datetime.date.today().year
    for path in sorted((DATA / "cards").rglob("*.json")):
        card = json.loads(path.read_text("utf-8"))
        errs = check(card, path)
        if errs:
            errors[str(path.relative_to(ROOT))] = errs
            continue
        entries.append({
            "id": card["id"], "path": str(path.relative_to(ROOT)),
            "title": card["title"], "themes": card["themes"], "use": card["use"],
            "scope": card["scope"], "published": card["published"], "updated": card["updated"],
            "dataYear": card["dataYear"], "stale": this_year - card["dataYear"] > STALE_YEARS,
            "inForce": card.get("inForce") is True,
            "text": search_text(card),
        })
    ids = {x["id"] for x in entries}
    for path in sorted((DATA / "cards").rglob("*.json")):
        card = json.loads(path.read_text("utf-8"))
        bad = [r["id"] for r in card.get("related", []) if isinstance(r, dict) and (r.get("id") not in ids or r.get("id") == card.get("id"))]
        if bad:
            errors.setdefault(str(path.relative_to(ROOT)), []).append("related: unknown or self id " + ", ".join(bad))
    if errors:
        for p, errs in errors.items():
            print(p)
            for x in errs:
                print("  -", x)
        sys.exit(1)
    entries.sort(key=lambda x: (x["published"], x["id"]), reverse=True)
    out = {"generated": datetime.date.today().isoformat(), "count": len(entries), "cards": entries}
    (DATA / "index.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), "utf-8")
    vocab = {}
    for x in entries:
        card = json.loads((ROOT / x["path"]).read_text("utf-8"))
        bucket = vocab.setdefault(card["themes"][0], {})
        for v in card["vocab"]:
            item = bucket.setdefault(v["zh"], {"zh": v["zh"], "en": v["en"], "cards": []})
            if card["id"] not in item["cards"]:
                item["cards"].append(card["id"])
    vocab_out = {t: sorted(b.values(), key=lambda v: v["zh"].encode("gb18030", "ignore")) for t, b in vocab.items()}
    (DATA / "vocab.json").write_text(json.dumps(vocab_out, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"{len(entries)} cards checked, data/index.json and data/vocab.json written")


if __name__ == "__main__":
    main()
