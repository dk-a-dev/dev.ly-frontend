import { useEffect, useState } from "react";
import { analyticsService } from "@/services/analyticsService";

export interface Stats {
  totalClicks: number;
  topReferrers: { referrer: string; count: number }[];
  clicksOverTime: { date: string; count: number }[];
  growth: number;
  devices: { device_type: string; count: number }[];
  os: { os: string; count: number }[];
}

export default function useProfileStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await analyticsService.getStats();
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch analytics stats:", err);
        // Fallback to empty state or handle error gracefully
        setStats(null);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  return { stats, loading };
}
