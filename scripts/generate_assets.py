#!/usr/bin/env python3
"""Scan asset folders and create/update js/assets.js, preserving custom metadata.
Usage: python scripts/generate_assets.py"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REGISTRY = ROOT / "js" / "assets.js"
IMG_DIR, CERT_DIR = ROOT / "assets" / "images", ROOT / "assets" / "documents" / "certificates"
IMG_EXT = {".jpg", ".jpeg", ".png", ".webp", ".svg"}
CERT_EXT = IMG_EXT - {".svg"} | {".pdf"}
HEADER = ("/* Asset registry. Edit metadata freely; run `python scripts/generate_assets.py` to add new files.\n"
          "   Keep it valid JSON inside the assignment (double quotes, no trailing commas). */\n"
          "window.PORTFOLIO_ASSETS = ")

def load():
    empty = {"projects": [], "samples": [], "certificates": [], "images": []}
    if not REGISTRY.exists():
        return empty
    m = re.search(r"window\.PORTFOLIO_ASSETS\s*=\s*(\{.*\})\s*;?\s*$", REGISTRY.read_text("utf-8"), re.S)
    if not m:
        raise SystemExit("Could not parse js/assets.js. Fix its syntax (or move it aside) and retry.")
    return {**empty, **json.loads(m.group(1))}

def files(base, exts):
    return sorted(p for p in base.rglob("*") if p.is_file() and p.suffix.lower() in exts) if base.exists() else []

def rel(p): return p.relative_to(ROOT).as_posix()
def title_of(p): return re.sub(r"[-_\s]+", " ", p.stem).strip().title() or p.name
def slug(p): return re.sub(r"[^a-z0-9]+", "-", rel(p).lower()).strip("-")
def key(e): return e.get("file") or e.get("image") or e.get("id")

def sync(entries, found, field, make):
    """Add new files, flag removed ones (never delete metadata), clear flag if file returns."""
    by_key = {key(e): e for e in entries if key(e)}
    names = {rel(p): p for p in found}
    for path, p in names.items():
        if path not in by_key:
            entries.append(make(p)); print("  + new:", path)
        else:
            by_key[path].pop("missing", None)
    for k, e in by_key.items():
        if k.startswith("assets/") and k not in names and (ROOT / k).exists() is False:
            if not e.get("missing"): print("  ! missing (metadata kept):", k)
            e["missing"] = True
    return entries

def main():
    reg = load()
    proj, samp = [], []
    for p in files(IMG_DIR / "projects", IMG_EXT):
        (samp if "samples" in p.relative_to(IMG_DIR / "projects").parts[:-1] else proj).append(p)
    mk = lambda p: {"id": slug(p), "title": title_of(p), "image": rel(p), "category": "Other",
                    "description": "", "technologies": [], "github": "", "demo": ""}
    reg["projects"] = sync(reg["projects"], proj, "image", mk)
    reg["samples"] = sync(reg["samples"], samp, "image", mk)
    reg["certificates"] = sync(reg["certificates"], files(CERT_DIR, CERT_EXT), "file", lambda p: {
        "id": slug(p), "title": title_of(p), "issuer": "", "date": "", "kind": "Certificate",
        "description": "", "file": rel(p), "type": p.suffix.lower().lstrip(".")})
    other = [p for p in files(IMG_DIR, IMG_EXT) if not (IMG_DIR / "projects") in p.parents]
    reg["images"] = sync(reg["images"], other, "src", lambda p: {"id": slug(p), "title": title_of(p), "file": rel(p)})
    REGISTRY.write_text(HEADER + json.dumps(reg, indent=2, ensure_ascii=False) + ";\n", "utf-8")
    print(f"Wrote {rel(REGISTRY)}: {len(reg['projects'])} projects, {len(reg['samples'])} samples, "
          f"{len(reg['certificates'])} certificates, {len(reg['images'])} images")

if __name__ == "__main__":
    main()
