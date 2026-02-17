'use client';

import { Link as LinkIcon, BarChart3, TrendingUp, MousePointerClick } from 'lucide-react';
import { SHORT_LINK_BASE_URL } from '@/lib/config';

interface Url {
  id: number;
  original_url: string;
  short_code: string;
  visit_count: number;
  created_at: string;
}

interface DashboardStatsProps {
  urls: Url[];
}

export default function DashboardStats({ urls }: DashboardStatsProps) {
  const totalLinks = urls.length;
  const totalClicks = urls.reduce((acc, url) => acc + url.visit_count, 0);
  
  // Find top performing link
  const topLink = urls.length > 0 
    ? urls.reduce((prev, current) => (prev.visit_count > current.visit_count) ? prev : current) 
    : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Links Card */}
      <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 flex items-center gap-4 transition-all duration-300 hover:shadow-md hover:border-theme-primary/50 group">
        <div className="p-3 bg-theme-bubble1 rounded-lg text-theme-primary group-hover:scale-110 transition-transform">
          <LinkIcon size={24} />
        </div>
        <div>
          <h3 className="text-sm font-medium text-theme-secondary">Total Links</h3>
          <p className="text-2xl font-bold text-theme-foreground">{totalLinks}</p>
        </div>
      </div>

      {/* Total Clicks Card */}
      <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 flex items-center gap-4 transition-all duration-300 hover:shadow-md hover:border-theme-accent/50 group">
        <div className="p-3 bg-theme-bubble1 rounded-lg text-theme-accent group-hover:scale-110 transition-transform">
          <MousePointerClick size={24} />
        </div>
        <div>
          <h3 className="text-sm font-medium text-theme-secondary">Total Clicks</h3>
          <p className="text-2xl font-bold text-theme-foreground">{totalClicks.toLocaleString()}</p>
        </div>
      </div>

      {/* Top Link Card */}
      <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 flex items-center gap-4 transition-all duration-300 hover:shadow-md hover:border-green-500/50 group">
        <div className="p-3 bg-theme-bubble1 rounded-lg text-green-500 group-hover:scale-110 transition-transform">
          <TrendingUp size={24} />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-theme-secondary">Top Performing</h3>
          <div className="truncate max-w-[200px]">
             {topLink ? (
                 <a href={`${SHORT_LINK_BASE_URL}/${topLink.short_code}`} target="_blank" className="text-xl font-bold text-theme-foreground hover:underline">
                    /{topLink.short_code}
                 </a>
             ) : (
                 <span className="text-xl font-bold text-theme-foreground">--</span>
             )}
          </div>
          {topLink && <span className="text-xs text-theme-secondary">{topLink.visit_count} clicks</span>}
        </div>
      </div>
    </div>
  );
}
