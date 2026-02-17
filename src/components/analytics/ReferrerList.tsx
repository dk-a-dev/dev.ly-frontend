import { Stats } from '@/hooks/useProfileStats';

interface ReferrerListProps {
  referrers: { referrer: string; count: number }[] | undefined;
}

export default function ReferrerList({ referrers }: ReferrerListProps) {
  return (
    <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 transition-colors duration-300">
        <h3 className="text-lg font-semibold mb-4 text-theme-foreground">Top Referrers</h3>
        {referrers && referrers.length > 0 ? (
            <div className="space-y-4">
                {referrers.map((ref, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-theme-bubble1/30 rounded-lg">
                         <div className="flex items-center gap-3">
                             <span className="text-theme-primary font-mono font-bold">#{idx + 1}</span>
                             <span className="text-theme-foreground font-medium">{ref.referrer}</span>
                         </div>
                         <span className="text-theme-secondary">{ref.count} clicks</span>
                    </div>
                ))}
            </div>
        ) : (
            <p className="text-theme-secondary">No referrer data available</p>
        )}
    </div>
  );
}
