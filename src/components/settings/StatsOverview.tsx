import { Monitor } from 'lucide-react';
import { Stats } from '@/hooks/useProfileStats';

interface StatsOverviewProps {
  stats: Stats | null;
  loading: boolean;
}

export default function StatsOverview({ stats, loading }: StatsOverviewProps) {
  return (
    <section className="bg-theme-background p-6 rounded-xl border border-theme-bubble2 shadow-sm transition-all hover:shadow-md h-full">
       <div className="flex items-center gap-2 mb-4">
        <Monitor className="w-5 h-5 text-theme-secondary" />
        <h2 className="text-xl font-semibold text-theme-foreground">Stats</h2>
      </div>
      <div className="space-y-3">
        {loading ? (
          <span className="text-theme-secondary animate-pulse">Loading stats...</span>
        ) : stats ? (
          <>
             <div className="flex justify-between items-center p-3 bg-theme-bubble1 rounded-lg">
              <span className="text-theme-secondary">Total Clicks</span>
              <span className="font-mono font-bold text-theme-primary text-lg">{stats.totalClicks}</span>
            </div>
             <div className="flex justify-between items-center p-3 bg-theme-bubble1 rounded-lg">
              <span className="text-theme-secondary">Top Referrer</span>
              <span className="font-mono font-medium text-theme-foreground truncate max-w-[150px]">{stats.topReferrers[0]?.referrer || "None"}</span>
            </div>
          </>
        ) : (
          <span className="text-theme-secondary">No stats available</span>
        )}
      </div>
    </section>
  );
}
