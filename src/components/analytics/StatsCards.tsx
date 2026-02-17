import { BarChart3, Users, TrendingUp } from 'lucide-react';
import { Stats } from '@/hooks/useProfileStats';

interface StatsCardsProps {
  stats: Stats | null;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Clicks Card */}
        <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 flex items-center gap-4 transition-colors duration-300">
            <div className="p-3 bg-theme-bubble1 rounded-lg text-theme-primary">
                <BarChart3 size={24} />
            </div>
            <div>
                <h3 className="text-sm font-medium text-theme-secondary">Total Clicks</h3>
                <p className="text-2xl font-bold text-theme-foreground">{stats?.totalClicks.toLocaleString() || 0}</p>
            </div>
        </div>

         {/* Top Referrer Card */}
         <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 flex items-center gap-4 transition-colors duration-300">
            <div className="p-3 bg-theme-bubble1 rounded-lg text-theme-accent">
                <Users size={24} />
            </div>
            <div className="min-w-0">
                <h3 className="text-sm font-medium text-theme-secondary">Top Referrer</h3>
                <p className="text-2xl font-bold text-theme-foreground truncate max-w-[200px] sm:max-w-[250px]" title={stats?.topReferrers?.[0]?.referrer}>
                    {stats?.topReferrers?.[0]?.referrer || "N/A"}
                </p>
            </div>
        </div>

        {/* Growth Card */}
         <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 flex items-center gap-4 transition-colors duration-300">
            <div className={`p-3 bg-theme-bubble1 rounded-lg ${
                (stats?.growth || 0) > 0 ? 'text-theme-accent' : (stats?.growth || 0) < 0 ? 'text-red-500' : 'text-theme-secondary'
            }`}>
                <TrendingUp size={24} />
            </div>
            <div>
                <h3 className="text-sm font-medium text-theme-secondary">Growth (7d)</h3>
                <p className="text-2xl font-bold text-theme-foreground">
                    {stats?.growth !== undefined ? (
                        <>
                            {stats.growth > 0 ? '+' : ''}{stats.growth}%
                        </>
                    ) : '---'}
                </p>
            </div>
        </div>
    </div>
  );
}
