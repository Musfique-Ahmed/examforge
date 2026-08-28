import { Topbar } from "@/components/shell/topbar";
import { SettingsView } from "@/components/settings/settings-view";

export default function SettingsPage() {
  return (
    <>
      <Topbar title="Settings" subtitle="Manage your preferences" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="mx-auto max-w-3xl">
          <SettingsView />
        </div>
      </main>
    </>
  );
}