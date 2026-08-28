import { Topbar } from "@/components/shell/topbar";
import { PacksList } from "@/components/packs/packs-list";

export default function PracticePacksPage() {
  return (
    <>
      <Topbar title="Practice Packs" subtitle="All your generated packs" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="mx-auto max-w-6xl">
          <PacksList />
        </div>
      </main>
    </>
  );
}