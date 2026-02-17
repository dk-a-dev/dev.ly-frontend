"use client";

import Image from "next/image";
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { LayoutDashboard, Shield, Zap, BarChart } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="relative h-screen w-full bg-theme-background overflow-hidden flex flex-col font-sans">
        {/* Animated Background Blobs - "Crazy" & Vibrant */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[var(--theme-primary)] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-40 animate-blob"></div>
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[var(--theme-accent)] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-[var(--theme-secondary)] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
            <div className="absolute bottom-[10%] right-[10%] w-80 h-80 bg-[var(--theme-primary)] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        </div>

      {/* Header */}
      <header className="px-6 h-16 flex items-center z-50 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center gap-2">
            <div className="p-2 bg-theme-primary/10 rounded-lg">
                <LayoutDashboard size={24} className="text-theme-primary" />
            </div>
            <span className="font-bold text-2xl text-theme-foreground">dev.ly</span>
        </div>
        <nav className="ml-auto flex items-center gap-6">
          {user ? (
            <Link className="text-sm font-medium text-theme-foreground hover:text-theme-primary transition-colors" href="/dashboard">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link className="text-sm font-medium text-theme-foreground hover:text-theme-primary transition-colors" href="/auth/login">
                Sign In
              </Link>
              <Link className="text-sm font-medium bg-theme-primary text-white px-5 py-2.5 rounded-full hover:shadow-lg hover:bg-theme-primary/90 transition-all hover:-translate-y-0.5" href="/auth/register">
                Get Started
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Main Content - Centered */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative z-10">
        <div className="space-y-6 max-w-4xl animate-fade-in">      
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-theme-foreground leading-tight">
              Shorten Links. <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-primary to-theme-accent">
                Expand Possibilties.
              </span>
            </h1>
            
            <p className="mx-auto max-w-2xl text-lg md:text-xl text-theme-secondary leading-relaxed">
              The most powerful URL shortener for modern businesses. Track clicks, analyze growth, and manage your links with a beautiful, intuitive dashboard.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                className="group h-12 px-8 rounded-full bg-theme-primary text-white font-semibold shadow-lg hover:shadow-theme-primary/30 flex items-center gap-2 transition-all hover:-translate-y-1"
                href={user ? "/dashboard" : "/auth/register"}
              >
                Start Shortening Free
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
             
            </div>
        </div>

        {/* Dashboard Showcase */}
        <div className="mt-12 w-full max-w-5xl px-4 animate-fade-in" style={{ animationDelay: '200ms', perspective: '2000px' }}>
            <div className="relative rounded-xl bg-theme-background/60 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden transform rotate-x-12 hover:rotate-x-0 transition-transform duration-700 ease-out group">
                 {/* Fake Browser Header */}
                 <div className="h-10 bg-black/5 border-b border-white/5 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                    <div className="ml-4 w-1/3 h-5 bg-black/5 rounded-md flex items-center px-2">
                        <div className="w-3 h-3 rounded-full bg-black/10"></div>
                    </div>
                 </div>
                 
                 {/* Mock UI Content - Abstract representation of the Dashboard */}
                 <div className="p-6 grid grid-cols-12 gap-6 opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                     {/* Sidebar Mock */}
                     <div className="hidden sm:block col-span-3 space-y-3">
                         <div className="h-8 w-3/4 bg-theme-primary/20 rounded-lg"></div>
                         <div className="h-4 w-full bg-theme-secondary/10 rounded-md"></div>
                         <div className="h-4 w-5/6 bg-theme-secondary/10 rounded-md"></div>
                         <div className="h-4 w-4/5 bg-theme-secondary/10 rounded-md"></div>
                     </div>
                     
                     {/* Main Content Mock */}
                     <div className="col-span-12 sm:col-span-9 space-y-6">
                         {/* Stats Row */}
                         <div className="grid grid-cols-3 gap-4">
                             <div className="h-24 rounded-xl bg-theme-primary/10 border border-theme-primary/20"></div>
                             <div className="h-24 rounded-xl bg-purple-500/10 border border-purple-500/20"></div>
                             <div className="h-24 rounded-xl bg-pink-500/10 border border-pink-500/20"></div>
                         </div>
                         {/* Chart Area */}
                         <div className="h-48 rounded-xl bg-theme-bubble1/50 border border-theme-bubble2 relative overflow-hidden flex items-end px-6 pb-0 gap-2">
                             {/* Fake Bar Chart bars */}
                             <div className="w-full bg-theme-primary/20 h-[40%] rounded-t-sm"></div>
                             <div className="w-full bg-theme-primary/30 h-[70%] rounded-t-sm"></div>
                             <div className="w-full bg-theme-primary/40 h-[50%] rounded-t-sm"></div>
                             <div className="w-full bg-theme-primary/60 h-[85%] rounded-t-sm"></div>
                             <div className="w-full bg-theme-primary/50 h-[60%] rounded-t-sm"></div>
                         </div>
                     </div>
                 </div>
            </div>
        </div>
      </main>
    </div>
  );
}
