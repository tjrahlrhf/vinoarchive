import { notFound } from "next/navigation";
import WineForm from "@/components/WineForm";
import { updateWineAction } from "@/app/actions";
import { getWine } from "@/lib/wines";

export const dynamic = "force-dynamic";

export default async function EditWinePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const wine = getWine(Number(id));
  if (!wine) notFound();

  const action = updateWineAction.bind(null, wine.id);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">
        Edit: {wine.vintage ?? "NV"} {wine.name}
      </h1>
      <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
        <WineForm wine={wine} action={action} submitLabel="Save changes" />
      </div>
    </div>
  );
}
