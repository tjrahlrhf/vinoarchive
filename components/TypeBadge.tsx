import type { WineType } from "@/lib/wines";

const STYLES: Record<WineType, string> = {
  red: "bg-rose-100 text-rose-900",
  white: "bg-amber-100 text-amber-900",
  "rosé": "bg-pink-100 text-pink-900",
  sparkling: "bg-sky-100 text-sky-900",
  dessert: "bg-orange-100 text-orange-900",
  fortified: "bg-purple-100 text-purple-900",
};

export default function TypeBadge({ type }: { type: WineType }) {
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
        STYLES[type] ?? "bg-stone-100 text-stone-700"
      }`}
    >
      {type}
    </span>
  );
}
