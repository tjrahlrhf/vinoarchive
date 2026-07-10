import { WINE_TYPES, type Wine } from "@/lib/wines";

const inputClass =
  "w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm " +
  "text-stone-900 shadow-sm focus:border-rose-800 focus:outline-none " +
  "focus:ring-1 focus:ring-rose-800";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function WineForm({
  wine,
  action,
  submitLabel,
}: {
  wine?: Wine;
  action: (form: FormData) => Promise<void>;
  submitLabel: string;
}) {
  return (
    <form action={action} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field label="Name *" className="sm:col-span-2">
        <input
          name="name"
          required
          defaultValue={wine?.name}
          placeholder="e.g. Barolo Bricco Boschis"
          className={inputClass}
        />
      </Field>

      <Field label="Producer">
        <input
          name="producer"
          defaultValue={wine?.producer}
          placeholder="e.g. Cavallotto"
          className={inputClass}
        />
      </Field>

      <Field label="Vintage">
        <input
          name="vintage"
          type="number"
          min={1800}
          max={2100}
          defaultValue={wine?.vintage ?? ""}
          placeholder="Leave blank for NV"
          className={inputClass}
        />
      </Field>

      <Field label="Type">
        <select name="type" defaultValue={wine?.type ?? "red"} className={inputClass}>
          {WINE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Grape(s)">
        <input
          name="grape"
          defaultValue={wine?.grape}
          placeholder="e.g. Nebbiolo"
          className={inputClass}
        />
      </Field>

      <Field label="Region">
        <input
          name="region"
          defaultValue={wine?.region}
          placeholder="e.g. Piedmont"
          className={inputClass}
        />
      </Field>

      <Field label="Country">
        <input
          name="country"
          defaultValue={wine?.country}
          placeholder="e.g. Italy"
          className={inputClass}
        />
      </Field>

      <Field label="Bottles">
        <input
          name="quantity"
          type="number"
          min={0}
          defaultValue={wine?.quantity ?? 1}
          className={inputClass}
        />
      </Field>

      <Field label="Price per bottle">
        <input
          name="price"
          type="number"
          min={0}
          step="0.01"
          defaultValue={wine?.price ?? ""}
          className={inputClass}
        />
      </Field>

      <Field label="Rating (50–100)">
        <input
          name="rating"
          type="number"
          min={50}
          max={100}
          defaultValue={wine?.rating ?? ""}
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Drink from">
          <input
            name="drink_from"
            type="number"
            min={1800}
            max={2200}
            defaultValue={wine?.drink_from ?? ""}
            className={inputClass}
          />
        </Field>
        <Field label="Drink until">
          <input
            name="drink_until"
            type="number"
            min={1800}
            max={2200}
            defaultValue={wine?.drink_until ?? ""}
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Notes" className="sm:col-span-2">
        <textarea
          name="notes"
          rows={4}
          defaultValue={wine?.notes}
          placeholder="Tasting notes, provenance, storage location…"
          className={inputClass}
        />
      </Field>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-md bg-rose-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-800"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
