import { Topbar } from "@/components/shell/topbar";
import { AnalyticsOverview } from "@/components/analytics/analytics-overview";

export default function AnalyticsPage() {
  return (
    <>
      <Topbar
        title="Analytics"
        subtitle="Track your preparation progress"
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="mx-auto max-w-6xl">
          <AnalyticsOverview />
        </div>
      </main>
    </>
  );
}