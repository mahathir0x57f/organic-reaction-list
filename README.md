# Organic Reaction List
vibecoded, idk how it works lol

The reaction data is stored in a normalized SQLite database and rendered by the static page from a generated snapshot.

## Database

`data/reactions.sqlite`

| Table | Contents |
| --- | --- |
| `zones` | Section titles |
| `reactions` | One row per named reaction, linked to a zone |
| `reagents` | Left-hand side chemicals, one row per reagent |
| `catalysts` | Arrow/condition text, one row per catalyst, solvent, reagent, step, temperature, etc. |
| `products` | Right-hand side chemicals, one row per product with an `is_main` flag |

A convenience view is included:

```sql
SELECT label, equation FROM v_equations LIMIT 5;
```

## Regenerating the browser snapshot

The browser does not read SQLite directly. `data/reactions.js` and `data/reactions.json` are generated from the database by SQL joins:

```bash
python3 tools/build_db.py
```

This is safe to run after editing the database.

To rebuild the database from the original raw dump (`data/seed.json`) and then export again:

```bash
python3 tools/build_db.py --seed
```

`index.html` loads `data/reactions.js` before `script.js`; `script.js` reads `window.REACTION_DB` and renders the equation table.
