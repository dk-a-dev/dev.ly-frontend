'use client';

import { useAuth } from '@/context/AuthContext';
import { urlService } from '@/services/urlService';
import { analyticsService } from '@/services/analyticsService';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import CreateLink from '@/components/dashboard/CreateLink';
import LinkList from '@/components/dashboard/LinkList';
import DashboardStats from '@/components/dashboard/DashboardStats';

interface Url {
  id: number;
  original_url: string;
  short_code: string;
  visit_count: number;
  created_at: string;
}

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [urls, setUrls] = useState<Url[]>([]);
  const [loading, setLoading] = useState(true);
  const [sparklineData, setSparklineData] = useState<Record<number, { date: string; count: number }[]>>({});
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
        router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  const fetchUrls = async () => {
    try {
      const res = await urlService.getMyUrls();
      setUrls(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch URLs');
    } finally {
      setLoading(false);
    }
  };

  const fetchSparklines = async () => {
    try {
      const res = await analyticsService.getUrlTimeSeries();
      setSparklineData(res.data);
    } catch (err) {
      console.error('Failed to fetch sparkline data:', err);
    }
  };

  useEffect(() => {
    if (user) {
        fetchUrls();
        fetchSparklines();
    }
  }, [user]);

  if (authLoading) return <div className="flex h-screen items-center justify-center text-theme-secondary">Loading...</div>;
  if (!user) return null; 

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <header className="mb-8">
          <div className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-theme-foreground">Dashboard</h1>
                <p className="text-theme-secondary mt-1">Manage your links and view performance</p>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-theme-secondary bg-theme-bubble1 px-4 py-2 rounded-full border border-theme-bubble2 shadow-sm">
                  {user?.username}
              </span>
            </div>
          </div>
      </header>
      <main>
          {/* Stats Overview */}
          <DashboardStats urls={urls} />

          <div className="flex flex-col gap-8">
              {/* Create Link Form - Full width */}
              <div className="w-full">
                  <CreateLink onUrlCreated={() => { fetchUrls(); fetchSparklines(); }} />
              </div>

              {/* Link List - Full width */}
              <div className="w-full">
                  <h2 className="text-xl font-semibold mb-4 text-theme-foreground">Your Links</h2>
                  <LinkList urls={urls} loading={loading} onRefresh={() => { fetchUrls(); fetchSparklines(); }} sparklineData={sparklineData} />
              </div>
          </div>
      </main>
    </div>
  );
}

