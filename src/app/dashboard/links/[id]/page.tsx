'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { analyticsService } from '@/services/analyticsService';
import { urlService } from '@/services/urlService';
import { useAuth } from '@/context/AuthContext';
import { SHORT_LINK_BASE_URL } from '@/lib/config';
import WorldMap from '@/components/analytics/WorldMap';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
  BarChart, Bar,
} from 'recharts';
import {
  ArrowLeft, ExternalLink, Globe, Smartphone, Monitor, Copy,
  MousePointerClick, Users, TrendingUp, Tag, Share2, Radio, Megaphone,
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface UtmEntry { name: string; count: string }

interface UrlStats {
  summary: { total_clicks: string; unique_visitors: string; unique_clicks: string };
  timeSeries: { time_bucket: string; count: string }[];
  geo: { country: string; count: string }[];
  devices: { device_type: string; count: string }[];
  os: { os: string; count: string }[];
  utm: { sources: UtmEntry[]; mediums: UtmEntry[]; campaigns: UtmEntry[] };
}

interface UrlInfo {
  id: number;
  original_url: string;
  short_code: string;
  visit_count: number;
  created_at: string;
}

const PIE_COLORS = [
  'var(--theme-primary)', '#fbbf24', '#a855f7', '#ec4899', '#64748b',
  '#06b6d4', '#10b981', '#ef4444',
];

export default function LinkAnalyticsPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState<UrlStats | null>(null);
  const [urlInfo, setUrlInfo] = useState<UrlInfo | null>(null);
  const [loading, setLoading] = useState(true);

  const id = Number(params.id);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user || !id) return;

    const fetchData = async () => {
      try {
        const [statsRes, urlsRes] = await Promise.all([
          analyticsService.getUrlStats(id),
          urlService.getMyUrls(),
        ]);
        setStats(statsRes.data);
        const found = urlsRes.data.find((u: UrlInfo) => u.id === id);
        setUrlInfo(found || null);
      } catch (err) {
        console.error('Failed to fetch link analytics:', err);
        toast.error('Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, id]);

  if (authLoading || loading) {
    return (
      <div className="flex h-screen items-center justify-center text-theme-secondary">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-theme-primary border-t-transparent rounded-full animate-spin" />
          <span>Loading analytics...</span>
        </div>
      </div>
    );
  }

  if (!stats || !urlInfo) {
    return (
      <div className="flex h-screen items-center justify-center text-theme-secondary">
        <div className="text-center">
          <p className="text-lg">No analytics data found for this link.</p>
          <button onClick={() => router.back()} className="mt-4 text-theme-primary hover:underline">
            ← Go back
          </button>
        </div>
      </div>
    );
  }

  const totalClicks = urlInfo.visit_count; // Authoritative count from urls table
  const analyticsClicks = parseInt(stats.summary.total_clicks); // Analytics-tracked clicks
  const uniqueVisitors = parseInt(stats.summary.unique_visitors);

  const timeData = stats.timeSeries.map(t => ({
    time: new Date(t.time_bucket).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric' }),
    clicks: parseInt(t.count),
  })).reverse();

  const deviceData = stats.devices.map(d => ({
    name: d.device_type || 'Unknown',
    value: parseInt(d.count),
  }));

  const osData = stats.os.map(o => ({
    name: o.os || 'Unknown',
    value: parseInt(o.count),
  }));

  const geoData = stats.geo.map(g => ({
    country: g.country || 'Unknown',
    count: parseInt(g.count),
  }));

  const shortUrl = `${SHORT_LINK_BASE_URL}/${urlInfo.short_code}`;

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Header */}
      <header>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-theme-secondary hover:text-theme-foreground transition-colors mb-6 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-theme-foreground flex items-center gap-2">
              /{urlInfo.short_code}
              <a href={shortUrl} target="_blank" className="text-theme-primary hover:text-theme-accent transition-colors">
                <ExternalLink size={18} />
              </a>
            </h1>
            <p className="text-sm text-theme-secondary mt-1 truncate max-w-lg" title={urlInfo.original_url}>
              {urlInfo.original_url}
            </p>
            <p className="text-xs text-theme-secondary mt-1">
              Created {new Date(urlInfo.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <button
            onClick={() => { navigator.clipboard.writeText(shortUrl); toast.success('Copied!'); }}
            className="flex items-center gap-2 px-4 py-2 bg-theme-primary text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-medium self-start"
          >
            <Copy size={14} />
            Copy Link
          </button>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-theme-background p-5 rounded-xl border border-theme-bubble2 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-theme-bubble1 rounded-lg text-theme-primary">
            <MousePointerClick size={22} />
          </div>
          <div>
            <p className="text-sm text-theme-secondary">Total Clicks</p>
            <p className="text-2xl font-bold text-theme-foreground">{totalClicks.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-theme-background p-5 rounded-xl border border-theme-bubble2 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-theme-bubble1 rounded-lg text-theme-accent">
            <Users size={22} />
          </div>
          <div>
            <p className="text-sm text-theme-secondary">Unique Visitors</p>
            <p className="text-2xl font-bold text-theme-foreground">{uniqueVisitors.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-theme-background p-5 rounded-xl border border-theme-bubble2 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-theme-bubble1 rounded-lg text-green-500">
            <TrendingUp size={22} />
          </div>
          <div>
            <p className="text-sm text-theme-secondary">Click Rate</p>
            <p className="text-2xl font-bold text-theme-foreground">
              {timeData.length > 0 ? (analyticsClicks / timeData.length).toFixed(1) : 0}
              <span className="text-sm text-theme-secondary font-normal ml-1">/period</span>
            </p>
          </div>
        </div>
      </div>

      {/* Click Trend Chart */}
      <div className="bg-theme-background p-6 rounded-xl border border-theme-bubble2">
        <h2 className="text-lg font-semibold text-theme-foreground mb-4">Click Trend</h2>
        {timeData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={timeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--theme-bubble2)" />
              <XAxis dataKey="time" tick={{ fill: 'var(--theme-secondary)', fontSize: 11 }} tickLine={false} />
              <YAxis tick={{ fill: 'var(--theme-secondary)', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-bubble2)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--theme-foreground)' }}
              />
              <Line type="monotone" dataKey="clicks" stroke="var(--theme-primary)" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-theme-secondary py-12">No click data yet</p>
        )}
      </div>

      {/* Device & OS Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Distribution */}
        <div className="bg-theme-background p-6 rounded-xl border border-theme-bubble2">
          <h2 className="text-lg font-semibold text-theme-foreground mb-4 flex items-center gap-2">
            <Monitor size={18} />
            Device Breakdown
          </h2>
          {deviceData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {deviceData.map((_, index) => (
                    <Cell key={`dev-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-bubble2)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--theme-foreground)' }}
                />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  formatter={(value) => <span className="text-theme-secondary text-sm ml-1 capitalize">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-[260px] text-theme-secondary">
              <Smartphone size={40} className="opacity-20 mb-3" />
              <p>No device data</p>
            </div>
          )}
        </div>

        {/* OS Distribution */}
        <div className="bg-theme-background p-6 rounded-xl border border-theme-bubble2">
          <h2 className="text-lg font-semibold text-theme-foreground mb-4 flex items-center gap-2">
            <Smartphone size={18} />
            OS Breakdown
          </h2>
          {osData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={osData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--theme-bubble2)" horizontal={false} />
                <XAxis type="number" tick={{ fill: 'var(--theme-secondary)', fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: 'var(--theme-secondary)', fontSize: 12 }} tickLine={false} axisLine={false} width={80} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-bubble2)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--theme-foreground)' }}
                  cursor={{ fill: 'var(--theme-bubble1)' }}
                />
                <Bar dataKey="value" fill="var(--theme-primary)" radius={[0, 6, 6, 0]} barSize={24} name="Clicks" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-[260px] text-theme-secondary">
              <Smartphone size={40} className="opacity-20 mb-3" />
              <p>No OS data</p>
            </div>
          )}
        </div>
      </div>

      {/* Geographic Distribution — World Map */}
      <div className="bg-theme-background p-6 rounded-xl border border-theme-bubble2">
        <h2 className="text-lg font-semibold text-theme-foreground mb-4 flex items-center gap-2">
          <Globe size={18} />
          Geographic Distribution
        </h2>
        {geoData.length > 0 ? (
          <div>
            <WorldMap data={geoData} />
            {/* Country list below map */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 mt-4 pt-4 border-t border-theme-bubble2">
              {geoData.map((g, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-theme-bubble1/30">
                  <span className="text-theme-foreground text-sm">{g.country}</span>
                  <span className="text-xs font-bold text-theme-primary">{g.count}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-theme-secondary py-8">No geographic data</p>
        )}
      </div>

      {/* UTM Campaign Tracking */}
      {stats.utm && (stats.utm.sources.length > 0 || stats.utm.mediums.length > 0 || stats.utm.campaigns.length > 0) && (
        <div className="bg-theme-background p-6 rounded-xl border border-theme-bubble2">
          <h2 className="text-lg font-semibold text-theme-foreground mb-4 flex items-center gap-2">
            <Tag size={18} />
            UTM Campaign Tracking
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sources */}
            <div>
              <h3 className="text-sm font-medium text-theme-secondary mb-3 uppercase tracking-wide flex items-center gap-1.5"><Share2 size={14} /> Sources</h3>
              {stats.utm.sources.length > 0 ? (
                <div className="space-y-2">
                  {stats.utm.sources.map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-theme-bubble1/50 border border-theme-bubble2">
                      <span className="text-theme-foreground text-sm font-medium">{s.name}</span>
                      <span className="text-xs font-bold text-theme-primary bg-theme-bubble1 px-2 py-1 rounded-full">{s.count}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-theme-secondary">No source data</p>
              )}
            </div>
            {/* Mediums */}
            <div>
              <h3 className="text-sm font-medium text-theme-secondary mb-3 uppercase tracking-wide flex items-center gap-1.5"><Radio size={14} /> Mediums</h3>
              {stats.utm.mediums.length > 0 ? (
                <div className="space-y-2">
                  {stats.utm.mediums.map((m, i) => (
                    <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-theme-bubble1/50 border border-theme-bubble2">
                      <span className="text-theme-foreground text-sm font-medium">{m.name}</span>
                      <span className="text-xs font-bold text-theme-primary bg-theme-bubble1 px-2 py-1 rounded-full">{m.count}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-theme-secondary">No medium data</p>
              )}
            </div>
            {/* Campaigns */}
            <div>
              <h3 className="text-sm font-medium text-theme-secondary mb-3 uppercase tracking-wide flex items-center gap-1.5"><Megaphone size={14} /> Campaigns</h3>
              {stats.utm.campaigns.length > 0 ? (
                <div className="space-y-2">
                  {stats.utm.campaigns.map((c, i) => (
                    <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-theme-bubble1/50 border border-theme-bubble2">
                      <span className="text-theme-foreground text-sm font-medium">{c.name}</span>
                      <span className="text-xs font-bold text-theme-primary bg-theme-bubble1 px-2 py-1 rounded-full">{c.count}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-theme-secondary">No campaign data</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
