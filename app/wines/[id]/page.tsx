import Link from "next/link";
import { notFound } from "next/navigation";
import TypeBadge from "@/components/TypeBadge";
import { deleteWineAction } from "@/app/actions";
import { getWine } from "@/lib/wines";

export const dynamic = "force-dynamic";

export default async function WinePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const wine = getWine(Number(id));
  if (!wine) notFound();

  const deleteAction = deleteWineAction.bind(null, wine.id);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {wine.vintage ?? "NV"} {wine.name}
          </h1>
          <p className="mt-1 text-stone-500">
            {[wine.producer, wine.region, wine.country]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
        <TypeBadge type={wine.type} />
      </div>

      <dl className="grid grid-cols-2 gap-4 rounded-lg border border-stone-200 bg-white p-6 shadow-sm sm:grid-cols-3">
        <Item label="Grape(s)" value={wine.grape || "—"} />
        <Item label="Bottles" value={String(wine.quantity)} />
        <Item
          label="Price"
          value={wine.price !== null ? `$${wine.price.toFixed(2)}` : "—"}
        />
        <Item
          label="Rating"
          value={wine.rating !== null ? `${wine.rating} / 100` : "—"}
        />
        <Item
          label="Drinking window"
          value={
            wine.drink_from || wine.drink_until
              ? `${wine.drink_from ?? "now"} – ${wine.drink_until ?? "?"}`
              : "—"
          }
        />
        <Item label="Added" value={wine.created_at.slice(0, 10)} />
      </dl>

      {wine.notes && (
        <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-stone-500">
            Notes
          </h2>
          <p className="whitespace-pre-wrap text-sm">{wine.notes}</p>
        </div>
      )}

      <div className="flex items-center gap-3">
        <Link
          href={`/wines/${wine.id}/edit`}
          className="rounded-md bg-rose-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-800"
        >
          Edit
        </Link>
        <form action={deleteAction}>
          <button
            type="submit"
            className="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-rose-900 shadow-sm hover:bg-rose-50"
          >
            Delete
          </button>
        </form>
        <Link href="/" className="text-sm text-stone-500 hover:underline">
          ← Back to cellar
        </Link>
      </div>
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-stone-500">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium">{value}</dd>
    </div>
  );
}
