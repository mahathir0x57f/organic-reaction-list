#!/usr/bin/env python3
"""Build and export the normalized reaction database used by the site.

Default run: read data/reactions.sqlite and refresh the browser snapshots.
`--seed`:    rebuild data/reactions.sqlite from data/seed.json first.

Schema highlights:
  zones        -> reaction groups shown as sections on the page
  reactions    -> one row per named reaction
  reagents     -> left-hand side chemicals (one row per reagent)
  catalysts    -> arrow/condition entries (one row per catalyst, solvent, step, temp, ...)
  products     -> right-hand side chemicals (one row per product, with is_main flag)
"""

from __future__ import annotations

import argparse
import json
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
DB_PATH = DATA / "reactions.sqlite"
SEED_PATH = DATA / "seed.json"
JS_SNAPSHOT = DATA / "reactions.js"
JSON_SNAPSHOT = DATA / "reactions.json"

SCHEMA = """
PRAGMA foreign_keys = ON;

CREATE TABLE zones (
    id         INTEGER PRIMARY KEY,
    title      TEXT NOT NULL,
    sort_order INTEGER NOT NULL UNIQUE
);

CREATE TABLE reactions (
    id         INTEGER PRIMARY KEY,
    zone_id    INTEGER NOT NULL REFERENCES zones(id) ON DELETE CASCADE,
    label      TEXT NOT NULL,
    sort_order INTEGER NOT NULL,
    UNIQUE (zone_id, sort_order)
);

CREATE TABLE reagents (
    id          INTEGER PRIMARY KEY,
    reaction_id INTEGER NOT NULL REFERENCES reactions(id) ON DELETE CASCADE,
    formula     TEXT NOT NULL,
    sort_order  INTEGER NOT NULL,
    UNIQUE (reaction_id, sort_order)
);

CREATE TABLE catalysts (
    id          INTEGER PRIMARY KEY,
    reaction_id INTEGER NOT NULL REFERENCES reactions(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    sort_order  INTEGER NOT NULL,
    UNIQUE (reaction_id, sort_order)
);

CREATE TABLE products (
    id          INTEGER PRIMARY KEY,
    reaction_id INTEGER NOT NULL REFERENCES reactions(id) ON DELETE CASCADE,
    formula     TEXT NOT NULL,
    is_main     INTEGER NOT NULL DEFAULT 0 CHECK (is_main IN (0, 1)),
    sort_order  INTEGER NOT NULL,
    UNIQUE (reaction_id, sort_order)
);

CREATE INDEX idx_reactions_zone    ON reactions(zone_id, sort_order);
CREATE INDEX idx_reagents_reaction ON reagents(reaction_id, sort_order);
CREATE INDEX idx_catalysts_reaction ON catalysts(reaction_id, sort_order);
CREATE INDEX idx_products_reaction ON products(reaction_id, sort_order);

-- Convenient plain-text view: SELECT equation FROM v_equations;
CREATE VIEW v_equations AS
SELECT
    r.id,
    z.title AS zone,
    r.label,
    (
        SELECT group_concat(formula, ' + ')
        FROM (SELECT formula FROM reagents WHERE reaction_id = r.id ORDER BY sort_order)
    ) AS reagents,
    (
        SELECT group_concat(name, ' · ')
        FROM (SELECT name FROM catalysts WHERE reaction_id = r.id ORDER BY sort_order)
    ) AS catalysts,
    (
        SELECT group_concat(formula, ' + ')
        FROM (SELECT formula FROM products WHERE reaction_id = r.id ORDER BY sort_order)
    ) AS products,
    (
        SELECT group_concat(formula, ' + ')
        FROM (SELECT formula FROM reagents WHERE reaction_id = r.id ORDER BY sort_order)
    ) || ' ⟶ ' || (
        SELECT group_concat(formula, ' + ')
        FROM (SELECT formula FROM products WHERE reaction_id = r.id ORDER BY sort_order)
    ) AS equation
FROM reactions AS r
JOIN zones AS z ON z.id = r.zone_id;
"""


def split_conditions(text: str) -> list[str]:
    """Same comma splitting used by the original UI (ignores commas in brackets)."""
    parts: list[str] = []
    depth = 0
    current = ""
    for ch in text:
        if ch in "([":
            depth += 1
        if ch in ")]":
            depth = max(0, depth - 1)
        if ch == "," and depth == 0:
            parts.append(current.strip())
            current = ""
            continue
        current += ch
    parts.append(current.strip())
    return [part for part in parts if part]


def build_database(seed: dict) -> None:
    DATA.mkdir(parents=True, exist_ok=True)
    if DB_PATH.exists():
        DB_PATH.unlink()

    conn = sqlite3.connect(DB_PATH)
    try:
        conn.executescript(SCHEMA)
        with conn:
            for zone_order, section in enumerate(seed["sections"], start=1):
                zone_id = conn.execute(
                    "INSERT INTO zones (title, sort_order) VALUES (?, ?)",
                    (section["zone"], zone_order),
                ).lastrowid

                for reaction_order, rxn in enumerate(section["reactions"], start=1):
                    reaction_id = conn.execute(
                        "INSERT INTO reactions (zone_id, label, sort_order) VALUES (?, ?, ?)",
                        (zone_id, rxn.get("label", ""), reaction_order),
                    ).lastrowid

                    for order, formula in enumerate(rxn.get("reactants", []), start=1):
                        conn.execute(
                            "INSERT INTO reagents (reaction_id, formula, sort_order) VALUES (?, ?, ?)",
                            (reaction_id, formula, order),
                        )

                    catalyst_order = 0
                    for condition in rxn.get("conditions", []):
                        for name in split_conditions(condition):
                            catalyst_order += 1
                            conn.execute(
                                "INSERT INTO catalysts (reaction_id, name, sort_order) VALUES (?, ?, ?)",
                                (reaction_id, name, catalyst_order),
                            )

                    for order, formula in enumerate(rxn.get("products", []), start=1):
                        conn.execute(
                            "INSERT INTO products (reaction_id, formula, is_main, sort_order) "
                            "VALUES (?, ?, ?, ?)",
                            (reaction_id, formula, 1 if order == 1 else 0, order),
                        )
    finally:
        conn.close()


def export_snapshots(conn: sqlite3.Connection) -> dict:
    integrity = conn.execute("PRAGMA integrity_check").fetchone()[0]
    if integrity != "ok":
        raise SystemExit(f"SQLite integrity check failed: {integrity}")
    fk_issues = conn.execute("PRAGMA foreign_key_check").fetchall()
    if fk_issues:
        raise SystemExit(f"Foreign key violations: {fk_issues}")

    sections = []
    for zone in conn.execute("SELECT id, title FROM zones ORDER BY sort_order"):
        reactions = []
        for rxn in conn.execute(
            "SELECT id, label FROM reactions WHERE zone_id = ? ORDER BY sort_order",
            (zone["id"],),
        ):
            reagents = [
                row[0]
                for row in conn.execute(
                    "SELECT formula FROM reagents WHERE reaction_id = ? ORDER BY sort_order",
                    (rxn["id"],),
                )
            ]
            catalysts = [
                row[0]
                for row in conn.execute(
                    "SELECT name FROM catalysts WHERE reaction_id = ? ORDER BY sort_order",
                    (rxn["id"],),
                )
            ]
            products = [
                {"formula": row[0], "is_main": bool(row[1])}
                for row in conn.execute(
                    "SELECT formula, is_main FROM products WHERE reaction_id = ? ORDER BY sort_order",
                    (rxn["id"],),
                )
            ]
            reactions.append(
                {
                    "label": rxn["label"],
                    "reagents": reagents,
                    "catalysts": catalysts,
                    "products": products,
                }
            )
        sections.append({"zone": zone["title"], "reactions": reactions})

    return {"sections": sections}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--seed",
        action="store_true",
        help="rebuild reactions.sqlite from data/seed.json before exporting",
    )
    args = parser.parse_args()

    if args.seed:
        if not SEED_PATH.exists():
            raise SystemExit(f"Missing seed file: {SEED_PATH}")
        seed = json.loads(SEED_PATH.read_text(encoding="utf-8"))
        build_database(seed)
    elif not DB_PATH.exists():
        raise SystemExit(f"Missing database: {DB_PATH} (run with --seed once)")

    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    try:
        snapshot = export_snapshots(conn)
        counts = {
            table: conn.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
            for table in ("zones", "reactions", "reagents", "catalysts", "products")
        }
    finally:
        conn.close()

    payload = json.dumps(snapshot, ensure_ascii=False, indent=2)
    JSON_SNAPSHOT.write_text(payload + "\n", encoding="utf-8")
    JS_SNAPSHOT.write_text(
        "// Generated from data/reactions.sqlite by tools/build_db.py — do not edit.\n"
        "window.REACTION_DB = " + payload + ";\n",
        encoding="utf-8",
    )

    print("Database:", DB_PATH.relative_to(ROOT))
    print("Rows:", ", ".join(f"{name}={count}" for name, count in counts.items()))
    print("Wrote:", JS_SNAPSHOT.relative_to(ROOT), "and", JSON_SNAPSHOT.relative_to(ROOT))


if __name__ == "__main__":
    main()
