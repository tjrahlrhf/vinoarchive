import WineForm from "@/components/WineForm";
import { addWineAction } from "@/app/actions";

export default function NewWinePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Add a wine</h1>
      <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
        <WineForm action={addWineAction} submitLabel="Add to cellar" />
      </div>
    </div>
  );
}
