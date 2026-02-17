"use client";

import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";
import useProfileStats from "@/hooks/useProfileStats";
import { Settings2 } from "lucide-react";
import ProfileCard from "@/components/settings/ProfileCard";
import StatsOverview from "@/components/settings/StatsOverview";
import ThemeSelector from "@/components/settings/ThemeSelector";

export default function SettingsPage() {
  const { stats, loading } = useProfileStats();
  const { theme, setTheme, availableThemes } = useTheme();

  // Get real user data from context
  const { user, loading: authLoading } = useAuth();

  if (authLoading) {
    return <div className="flex h-screen items-center justify-center text-theme-secondary">Loading profile...</div>;
  }

  if (!user) {
      return <div className="flex h-screen items-center justify-center text-theme-secondary">Please log in to view settings.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-8 animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <Settings2 className="w-8 h-8 text-theme-primary" />
        <h1 className="text-3xl font-bold text-theme-foreground">Settings</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Section */}
        <ProfileCard user={user} />

        {/* Stats Section */}
        <StatsOverview stats={stats} loading={loading} />
      </div>

      {/* Theme Gallery */}
      <ThemeSelector 
        themes={availableThemes} 
        currentTheme={theme} 
        onSelect={setTheme} 
      />
    </div>
  );
}
