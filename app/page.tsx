import { Topbar } from "@/components/shell/topbar";
import { Greeting } from "@/components/dashboard/greeting";
import { PrepOverview } from "@/components/dashboard/prep-overview";
import { RecentPacks } from "@/components/dashboard/recent-packs";
import { ActivityFeed } from "@/components/dashboard/activity-feed";

export default function DashboardPage() {
  return (
    <>
      <Topbar title="Dashboard" subtitle="Welcome back to your study system" />
      <main className="flex-1 space-y-8 p-4 sm:p-6 lg:p-8 animate-fade-in">
        <Greeting />
        <PrepOverview />
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.6fr_1fr]">
          <RecentPacks />
          <ActivityFeed />
        </div>
      </main>
    </>
  );
}