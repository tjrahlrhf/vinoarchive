# 🍷 VinoArchive

A personal wine cellar archive. Catalog your bottles, track quantities and
cellar value, rate wines on the 100-point scale, and keep tasting notes and
drinking windows — all stored locally in SQLite.

## Features

- **Cellar overview** — bottle count, distinct labels, and total cellar value at a glance
- **Search & filter** — by name, producer, grape, region, or country; filter by wine type; sort by name, vintage, or rating
- **Full wine records** — producer, vintage (or NV), type, grapes, region/country, price, quantity, 50–100 rating, drinking window, and free-form notes
- **Zero-config storage** — a SQLite database is created automatically at `data/vinoarchive.db` on first run (with a few sample bottles to get you started)

## Stack

- [Next.js](https://nextjs.org) (App Router, Server Actions)
- TypeScript
- Tailwind CSS
- SQLite via [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm start`     | Serve the production build |
| `npm run lint`  | Lint with ESLint           |

## Data

All data lives in `data/vinoarchive.db` (gitignored). Back it up by copying
that file; delete it to start fresh (sample bottles are re-seeded on an empty
database).
