import { getDb } from "./db";

export const WINE_TYPES = [
  "red",
  "white",
  "rosé",
  "sparkling",
  "dessert",
  "fortified",
] as const;

export type WineType = (typeof WINE_TYPES)[number];

export interface Wine {
  id: number;
  name: string;
  producer: string;
  vintage: number | null;
  type: WineType;
  grape: string;
  region: string;
  country: string;
  quantity: number;
  price: number | null;
  rating: number | null;
  drink_from: number | null;
  drink_until: number | null;
  notes: string;
  created_at: string;
}

export type WineInput = Omit<Wine, "id" | "created_at">;

export interface WineFilters {
  q?: string;
  type?: string;
  sort?: string;
}

const SORTS: Record<string, string> = {
  newest: "created_at DESC, id DESC",
  name: "name COLLATE NOCASE ASC",
  vintage: "vintage IS NULL, vintage ASC",
  rating: "rating IS NULL, rating DESC",
};

export function listWines(filters: WineFilters = {}): Wine[] {
  const db = getDb();
  const where: string[] = [];
  const params: Record<string, string> = {};

  if (filters.q) {
    where.push(
      "(name LIKE @q OR producer LIKE @q OR grape LIKE @q OR region LIKE @q OR country LIKE @q)"
    );
    params.q = `%${filters.q}%`;
  }
  if (filters.type && (WINE_TYPES as readonly string[]).includes(filters.type)) {
    where.push("type = @type");
    params.type = filters.type;
  }

  const orderBy = SORTS[filters.sort ?? ""] ?? SORTS.newest;
  const sql = `
    SELECT * FROM wines
    ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
    ORDER BY ${orderBy}
  `;
  return db.prepare(sql).all(params) as Wine[];
}

export function getWine(id: number): Wine | undefined {
  return getDb().prepare("SELECT * FROM wines WHERE id = ?").get(id) as
    | Wine
    | undefined;
}

export function createWine(input: WineInput): number {
  const result = getDb()
    .prepare(
      `INSERT INTO wines (name, producer, vintage, type, grape, region, country,
                          quantity, price, rating, drink_from, drink_until, notes)
       VALUES (@name, @producer, @vintage, @type, @grape, @region, @country,
               @quantity, @price, @rating, @drink_from, @drink_until, @notes)`
    )
    .run(input);
  return Number(result.lastInsertRowid);
}

export function updateWine(id: number, input: WineInput): void {
  getDb()
    .prepare(
      `UPDATE wines SET
         name = @name, producer = @producer, vintage = @vintage, type = @type,
         grape = @grape, region = @region, country = @country,
         quantity = @quantity, price = @price, rating = @rating,
         drink_from = @drink_from, drink_until = @drink_until, notes = @notes
       WHERE id = @id`
    )
    .run({ ...input, id });
}

export function deleteWine(id: number): void {
  getDb().prepare("DELETE FROM wines WHERE id = ?").run(id);
}

export interface CellarStats {
  bottles: number;
  labels: number;
  value: number;
}

export function cellarStats(): CellarStats {
  const row = getDb()
    .prepare(
      `SELECT COALESCE(SUM(quantity), 0) AS bottles,
              COUNT(*) AS labels,
              COALESCE(SUM(quantity * COALESCE(price, 0)), 0) AS value
       FROM wines`
    )
    .get() as CellarStats;
  return row;
}
