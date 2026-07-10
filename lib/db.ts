import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "vinoarchive.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (db) return db;

  fs.mkdirSync(DATA_DIR, { recursive: true });
  db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");

  db.exec(`
    CREATE TABLE IF NOT EXISTS wines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      producer TEXT NOT NULL DEFAULT '',
      vintage INTEGER,
      type TEXT NOT NULL DEFAULT 'red',
      grape TEXT NOT NULL DEFAULT '',
      region TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT '',
      quantity INTEGER NOT NULL DEFAULT 1,
      price REAL,
      rating INTEGER,
      drink_from INTEGER,
      drink_until INTEGER,
      notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  seedIfEmpty(db);
  return db;
}

function seedIfEmpty(db: Database.Database) {
  const count = db.prepare("SELECT COUNT(*) AS n FROM wines").get() as {
    n: number;
  };
  if (count.n > 0) return;

  const insert = db.prepare(`
    INSERT INTO wines (name, producer, vintage, type, grape, region, country,
                       quantity, price, rating, drink_from, drink_until, notes)
    VALUES (@name, @producer, @vintage, @type, @grape, @region, @country,
            @quantity, @price, @rating, @drink_from, @drink_until, @notes)
  `);

  const samples = [
    {
      name: "Barolo Bricco Boschis",
      producer: "Cavallotto",
      vintage: 2019,
      type: "red",
      grape: "Nebbiolo",
      region: "Piedmont",
      country: "Italy",
      quantity: 2,
      price: 62,
      rating: 94,
      drink_from: 2027,
      drink_until: 2045,
      notes: "Classic tar and roses. Needs time.",
    },
    {
      name: "Riesling Kabinett Wehlener Sonnenuhr",
      producer: "J.J. Prüm",
      vintage: 2022,
      type: "white",
      grape: "Riesling",
      region: "Mosel",
      country: "Germany",
      quantity: 6,
      price: 34,
      rating: 92,
      drink_from: 2025,
      drink_until: 2040,
      notes: "Green apple, slate, featherweight sweetness.",
    },
    {
      name: "Brut Réserve",
      producer: "Billecart-Salmon",
      vintage: null,
      type: "sparkling",
      grape: "Chardonnay / Pinot Noir / Meunier",
      region: "Champagne",
      country: "France",
      quantity: 3,
      price: 55,
      rating: 90,
      drink_from: null,
      drink_until: null,
      notes: "House NV. Reliable apéritif.",
    },
  ];

  const tx = db.transaction(() => {
    for (const s of samples) insert.run(s);
  });
  tx();
}
