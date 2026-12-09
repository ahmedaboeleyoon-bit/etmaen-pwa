#!/usr/bin/env python3
"""
Builds compact, normalized offline JSON indexes for Etmaen from egyptian_drugs_eg_drugs.csv.
Outputs:
  - public/data/egyptian-drugs-index-v1.json (core catalog + prices + active keys)
  - public/data/egyptian-drugs-uses-v1.json (lazy-loaded Arabic uses sidecar)
"""

import csv
import json
import os
import re
from pathlib import Path

CSV_DEFAULT = Path(r"c:\Users\HP VICTUS 16\Downloads\egyptian_drugs_eg_drugs.csv")
ROOT_DIR = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT_DIR / "public" / "data"

FORM_PATTERNS = [
    (
        3,
        re.compile(
            r"(?:vial|amp|inj|\bi\.v\.|\bi\.m\.|\bs\.c\.|infusion|penfill|prefilled|syringe|امبول|فيال|حقن|وريد|عضل)",
            re.I,
        ),
    ),
    (
        4,
        re.compile(
            r"(?:supp|rectal|vaginal|ovule|لبوس|اقماع|شرج)",
            re.I,
        ),
    ),
    (
        5,
        re.compile(
            r"(?:cream|gel|oint|lotion|shampoo|foam|wash|paste|soap|oil|paint|patch|كريم|جل|مرهم|لوشن|شامبو|غسول)",
            re.I,
        ),
    ),
    (
        6,
        re.compile(
            r"(?:drop|eye|ear|nasal|spray|inhaler|nebul|mouth|gargle|نقط|قطره|قطرة|بخاخ|سبراي|استنشاق)",
            re.I,
        ),
    ),
    (
        2,
        re.compile(
            r"(?:syrup|susp|elixir|oral\s+sol|شراب|معلق)",
            re.I,
        ),
    ),
    (
        7,
        re.compile(
            r"(?:sachet|packet|powder|granule|eff\.?\s*powder|كيس|اكياس|أكياس|فوار)",
            re.I,
        ),
    ),
    (
        1,
        re.compile(
            r"(?:tab|cap|pill|lozenge|chew|film|coated|قرص|اقراص|أقراص|كبسول)",
            re.I,
        ),
    ),
]


def parse_price(raw: str) -> float:
    s = (raw or "").strip()
    if not s:
        return 0.0
    try:
        val = float(s)
        if val <= 0:
            return 0.0
        return round(val, 2)
    except ValueError:
        return 0.0


def parse_units(raw: str) -> int:
    s = (raw or "").strip()
    if not s:
        return 1
    try:
        val = int(float(s))
        return val if val >= 1 else 1
    except ValueError:
        return 1


def classify_form(name: str, arabic: str) -> int:
    combined = f"{name} {arabic}".strip()
    for code, pat in FORM_PATTERNS:
        if pat.search(combined):
            return code
    return 0


def canonical_active_key(raw_active: str) -> str:
    s = (raw_active or "").lower().strip()
    if not s:
        return ""
    # Strip parenthetical synonyms e.g. paracetamol(acetaminophen)
    s = re.sub(r"\([^)]*\)", "", s)
    # Common spelling normalizations
    s = s.replace("amoxycillin", "amoxicillin")
    s = s.replace("sulph", "sulf")
    parts = []
    for part in s.split("+"):
        cleaned = re.sub(r"\s+", " ", part).strip(" ,;-")
        if cleaned:
            parts.append(cleaned)
    parts.sort()
    return "+".join(parts)


def intern(table: dict[str, int], val: str) -> int:
    v = (val or "").strip()
    if not v:
        return -1
    if v not in table:
        table[v] = len(table)
    return table[v]


def main() -> None:
    if not CSV_DEFAULT.exists():
        raise FileNotFoundError(f"CSV file not found: {CSV_DEFAULT}")

    OUT_DIR.mkdir(parents=True, exist_ok=True)

    actives: dict[str, int] = {}
    active_keys: dict[str, int] = {}
    companies: dict[str, int] = {}
    descs: dict[str, int] = {}
    uses_table: dict[str, int] = {}

    items = []
    uses_map: dict[str, int] = {}

    with CSV_DEFAULT.open("r", encoding="utf-8-sig", errors="replace", newline="") as f:
        reader = csv.DictReader(f)
        for idx, row in enumerate(reader, start=1):
            raw_id = (row.get("id") or "").strip()
            try:
                drug_id = int(raw_id) if raw_id else idx
            except ValueError:
                drug_id = idx

            name = re.sub(r"\s+", " ", (row.get("name") or "").strip())
            arabic = re.sub(r"\s+", " ", (row.get("arabic") or "").strip())
            active = re.sub(r"\s+", " ", (row.get("active") or "").strip())
            company = re.sub(r"\s+", " ", (row.get("company") or "").strip())
            desc = re.sub(r"\s+", " ", (row.get("description") or "").strip())
            uses = re.sub(r"\s+", " ", (row.get("uses") or "").strip())

            price = parse_price(row.get("price") or "")
            old_raw = parse_price(row.get("oldprice") or "")
            oldprice = old_raw if (old_raw > 0 and old_raw != price) else 0.0
            units = parse_units(row.get("units") or "")
            form_code = classify_form(name, arabic)

            a_idx = intern(actives, active)
            ak_idx = intern(active_keys, canonical_active_key(active))
            c_idx = intern(companies, company)
            d_idx = intern(descs, desc)

            has_uses = 0
            if uses:
                u_idx = intern(uses_table, uses)
                uses_map[str(drug_id)] = u_idx
                has_uses = 1

            # Format numeric cleanly: avoid .0 float noise where integer
            p_val = int(price) if price == int(price) else price
            op_val = int(oldprice) if oldprice == int(oldprice) else oldprice

            items.append(
                [
                    drug_id,
                    name,
                    arabic,
                    p_val,
                    op_val,
                    units,
                    form_code,
                    a_idx,
                    ak_idx,
                    c_idx,
                    d_idx,
                    has_uses,
                ]
            )

    index_payload = {
        "v": 1,
        "count": len(items),
        "a": list(actives.keys()),
        "ak": list(active_keys.keys()),
        "c": list(companies.keys()),
        "d": list(descs.keys()),
        "i": items,
    }

    uses_payload = {
        "v": 1,
        "u": list(uses_table.keys()),
        "m": uses_map,
    }

    index_path = OUT_DIR / "egyptian-drugs-index-v1.json"
    uses_path = OUT_DIR / "egyptian-drugs-uses-v1.json"

    index_bytes = json.dumps(index_payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    uses_bytes = json.dumps(uses_payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")

    index_path.write_bytes(index_bytes)
    uses_path.write_bytes(uses_bytes)

    print(f"Generated {index_path} -> {len(items)} items, {len(index_bytes):,} bytes ({len(index_bytes)/1024/1024:.2f} MB)")
    print(f"Generated {uses_path} -> {len(uses_map)} mapped uses, {len(uses_bytes):,} bytes ({len(uses_bytes)/1024/1024:.2f} MB)")


if __name__ == "__main__":
    main()
