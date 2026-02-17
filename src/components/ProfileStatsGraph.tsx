"use client";

import { useTheme } from "@/context/ThemeContext";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ProfileStatsGraphProps {
  data?: { date: string; count: number }[];
}

export default function ProfileStatsGraph({ data }: ProfileStatsGraphProps) {
  const { theme } = useTheme();

  if (!data || data.length === 0) {
    return (
      <div className="h-[300px] w-full mt-4 p-4 bg-theme-background rounded-xl border border-theme-bubble2 shadow-sm flex items-center justify-center">
        <p className="text-theme-secondary">No activity data available</p>
      </div>
    );
  }

  // Format data for chart
  const chartData = data.map(item => ({
    name: new Date(item.date).toLocaleDateString(undefined, { weekday: 'short' }), // "Mon", "Tue"
    clicks: item.count,
    fullDate: item.date
  }));

  return (
    <div className="h-[300px] w-full mt-4 p-4 bg-theme-background rounded-xl border border-theme-bubble2 shadow-sm">
      <h3 className="text-lg font-semibold mb-4 text-theme-foreground">
        Activity Overview
      </h3>
      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={theme.colors.primary}
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor={theme.colors.primary}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme.colors.bubble2}
              vertical={false}
            />
            <XAxis
              dataKey="name"
              stroke={theme.colors.secondary}
              tick={{ fontSize: 12, fill: theme.colors.secondary }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke={theme.colors.secondary}
              tick={{ fontSize: 12, fill: theme.colors.secondary }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value: number) => `${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.bubble2,
                borderRadius: "8px",
                color: theme.colors.foreground,
              }}
              itemStyle={{ color: theme.colors.primary }}
              cursor={{ stroke: theme.colors.bubble3 }}
              labelStyle={{ color: theme.colors.secondary }}
            />
            <Area
              type="monotone"
              dataKey="clicks"
              stroke={theme.colors.primary}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorClicks)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
