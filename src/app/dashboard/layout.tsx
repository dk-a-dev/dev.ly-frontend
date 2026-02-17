'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/auth/login');
        }
    }, [user, loading, router]);
    
    if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
    if (!user) return null;

  return (
    <div className="min-h-screen bg-theme-background">
      <Sidebar />
      <div className="pl-64">
        <main className="py-10 px-8">
            {children}
        </main>
      </div>
    </div>
  );
}
