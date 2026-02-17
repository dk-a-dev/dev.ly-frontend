import { useMemo } from 'react';
import ProfileStatsGraph from '@/components/ProfileStatsGraph';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Smartphone } from 'lucide-react';
import { Stats } from '@/hooks/useProfileStats';

interface ChartsSectionProps {
  stats: Stats | null;
}

export default function ChartsSection({ stats }: ChartsSectionProps) {
  const deviceData = useMemo(() => {
      if (!stats?.devices) return [];
      return stats.devices.map(d => ({
          name: d.device_type || 'Unknown',
          value: parseInt(d.count.toString())
      }));
  }, [stats?.devices]);

  const COLORS = ['var(--theme-primary)', '#fbbf24', '#a855f7', '#ec4899', '#64748b'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart (Clicks Over Time) */}
        <div className="lg:col-span-2 bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 transition-colors duration-300">
             <ProfileStatsGraph data={stats?.clicksOverTime} />
        </div>

        {/* Device Distribution Donut Chart */}
        <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 transition-colors duration-300 flex flex-col">
            <h3 className="text-lg font-semibold text-theme-foreground mb-6">Device Distribution</h3>
            <div className="flex-1 min-h-[300px] relative flex items-center justify-center">
                {deviceData.length > 0 ? (
                    <>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={deviceData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {deviceData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-bubble2)', borderRadius: '8px' }}
                                    itemStyle={{ color: 'var(--theme-foreground)' }}
                                />
                                <Legend 
                                    verticalAlign="bottom" 
                                    height={36} 
                                    iconType="circle"
                                    formatter={(value) => <span className="text-theme-secondary text-sm ml-1 capitalize">{value}</span>}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Label */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                            <span className="text-3xl font-bold text-theme-foreground">
                                {stats?.totalClicks.toLocaleString()}
                            </span>
                            <span className="text-xs text-theme-secondary uppercase tracking-wider">Clicks</span>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-theme-secondary">
                        <Smartphone size={48} className="mb-4 opacity-20" />
                        <p>No device data yet</p>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
}
