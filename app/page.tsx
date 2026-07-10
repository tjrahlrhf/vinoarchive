import Link from "next/link";
import TypeBadge from "@/components/TypeBadge";
import { cellarStats, listWines, WINE_TYPES } from "@/lib/wines";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const wines = listWines(params);
  const stats = cellarStats();

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-3 gap-4">
        <StatCard label="Bottles" value={String(stats.bottles)} />
        <StatCard label="Labels" value={String(stats.labels)} />
        <StatCard
          label="Cellar value"
          value={`$${stats.value.toLocaleString(undefined, {
            maximumFractionDigits: 0,
          })}`}
        />
      </section>

      <form method="GET" className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Search name, producer, grape, region…"
          className="min-w-48 flex-1 rounded-md border border-stone-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-rose-800 focus:outline-none focus:ring-1 focus:ring-rose-800"
        />
        <select
          name="type"
          defaultValue={params.type ?? ""}
          className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm shadow-sm"
        >
          <option value="">All types</option>
          {WINE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          name="sort"
          defaultValue={params.sort ?? "newest"}
          className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm shadow-sm"
        >
          <option value="newest">Newest first</option>
          <option value="name">Name A–Z</option>
          <option value="vintage">Vintage</option>
          <option value="rating">Rating</option>
        </select>
        <button
          type="submit"
          className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-medium shadow-sm hover:bg-stone-100"
        >
          Filter
        </button>
      </form>

      {wines.length === 0 ? (
        <p className="rounded-md border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500">
          No wines match.{" "}
          <Link href="/wines/new" className="font-medium text-rose-900 underline">
            Add one?
          </Link>
        </p>
      ) : (
        <ul className="divide-y divide-stone-200 overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
          {wines.map((wine) => (
            <li key={wine.id}>
              <Link
                href={`/wines/${wine.id}`}
                className="flex items-center gap-4 px-4 py-3 hover:bg-stone-50"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">
                    {wine.vintage ?? "NV"} {wine.name}
                  </p>
                  <p className="truncate text-sm text-stone-500">
                    {[wine.producer, wine.region, wine.country]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <TypeBadge type={wine.type} />
                {wine.rating !== null && (
                  <span className="text-sm font-semibold tabular-nums text-stone-700">
                    {wine.rating}
                  </span>
                )}
                <span className="text-sm tabular-nums text-stone-500">
                  ×{wine.quantity}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
    </div>
  );
}
