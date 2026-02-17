'use client';

import { useAuth } from '@/context/AuthContext';
import useProfileStats from '@/hooks/useProfileStats';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import StatsCards from '@/components/analytics/StatsCards';
import ChartsSection from '@/components/analytics/ChartsSection';
import ReferrerList from '@/components/analytics/ReferrerList';

export default function AnalyticsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { stats, loading: statsLoading } = useProfileStats();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  if (authLoading || statsLoading) {
    return <div className="flex bg-theme-background h-screen items-center justify-center text-theme-secondary">Loading analytics...</div>;
  }

  if (!user) return null;

  return (
    <div className="space-y-8 animate-fade-in pb-10">
        <header>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-theme-foreground">Analytics</h1>
            <p className="text-theme-secondary mt-1">Overview of your link performance</p>
        </header>

        <StatsCards stats={stats} />
        <ChartsSection stats={stats} />
        <ReferrerList referrers={stats?.topReferrers} />
    </div>
  );
}
