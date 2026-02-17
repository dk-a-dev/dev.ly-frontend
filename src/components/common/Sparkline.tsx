'use client';

import { AreaChart, Area, ResponsiveContainer } from 'recharts';

interface SparklineProps {
  data: { date: string; count: number }[];
  color?: string;
  height?: number;
}

export default function Sparkline({ data, color = 'var(--theme-primary)', height = 40 }: SparklineProps) {
  if (!data || data.length === 0) {
    // Show a flat line for no data
    return (
      <div style={{ height }} className="flex items-end justify-center opacity-20">
        <svg width="80" height={height} viewBox={`0 0 80 ${height}`}>
          <line x1="0" y1={height - 4} x2="80" y2={height - 4} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" className="text-theme-secondary" />
        </svg>
      </div>
    );
  }

  return (
    <div style={{ width: 100, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`sparkGrad-${color.replace(/[^a-zA-Z0-9]/g, '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="count"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#sparkGrad-${color.replace(/[^a-zA-Z0-9]/g, '')})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
