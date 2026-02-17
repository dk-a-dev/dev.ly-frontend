'use client';

import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps';
import { useState } from 'react';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Country name → [lng, lat] mapping for common countries
const COUNTRY_COORDS: Record<string, [number, number]> = {
  'US': [-98.5, 39.8],
  'GB': [-1.5, 53.0],
  'IN': [78.9, 22.5],
  'DE': [10.4, 51.2],
  'FR': [2.2, 46.6],
  'CA': [-106.3, 56.1],
  'AU': [133.8, -25.3],
  'JP': [138.3, 36.2],
  'BR': [-51.9, -14.2],
  'CN': [104.2, 35.9],
  'RU': [105.3, 61.5],
  'KR': [127.8, 36.0],
  'IT': [12.6, 42.5],
  'ES': [-3.7, 40.5],
  'MX': [-102.6, 23.6],
  'ID': [113.9, -0.8],
  'NL': [5.3, 52.1],
  'SE': [18.6, 60.1],
  'SG': [103.8, 1.4],
  'PL': [19.1, 52.0],
  'Unknown': [0, 0],
};

interface GeoEntry {
  country: string;
  count: number;
}

interface WorldMapProps {
  data: GeoEntry[];
}

export default function WorldMap({ data }: WorldMapProps) {
  const [tooltip, setTooltip] = useState<{ name: string; count: number; x: number; y: number } | null>(null);

  const maxCount = Math.max(...data.map(d => d.count), 1);

  // Filter out Unknown and map to coordinates
  const markers = data
    .filter(d => d.country !== 'Unknown' && COUNTRY_COORDS[d.country])
    .map(d => ({
      name: d.country,
      count: d.count,
      coordinates: COUNTRY_COORDS[d.country] as [number, number],
    }));

  const unknownCount = data.find(d => d.country === 'Unknown')?.count || 0;

  return (
    <div className="relative">
      <ComposableMap
        projection="geoNaturalEarth1"
        projectionConfig={{ scale: 140, center: [10, 5] }}
        style={{ width: '100%', height: 'auto' }}
        viewBox="0 0 800 420"
      >
        {/* Dotted world outline */}
        <Geographies geography={GEO_URL}>
          {({ geographies }: { geographies: any[] }) =>
            geographies.map((geo: any) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="none"
                stroke="var(--theme-bubble2)"
                strokeWidth={0.5}
                style={{
                  default: { outline: 'none' },
                  hover: { outline: 'none', fill: 'var(--theme-bubble1)' },
                  pressed: { outline: 'none' },
                }}
              />
            ))
          }
        </Geographies>

        {/* Click markers */}
        {markers.map(({ name, count, coordinates }) => {
          const size = Math.max(6, Math.min(30, (count / maxCount) * 30));
          return (
            <Marker key={name} coordinates={coordinates}>
              {/* Glow effect */}
              <circle
                r={size + 4}
                fill="var(--theme-primary)"
                opacity={0.15}
              />
              {/* Main bubble */}
              <circle
                r={size}
                fill="var(--theme-primary)"
                opacity={0.6}
                stroke="var(--theme-primary)"
                strokeWidth={1}
                style={{ cursor: 'pointer' }}
                onMouseEnter={(e) => {
                  const rect = (e.target as SVGElement).closest('svg')?.getBoundingClientRect();
                  if (rect) {
                    setTooltip({
                      name,
                      count,
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top,
                    });
                  }
                }}
                onMouseLeave={() => setTooltip(null)}
              />
              {/* Center dot */}
              <circle r={3} fill="var(--theme-primary)" />
            </Marker>
          );
        })}
      </ComposableMap>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="absolute pointer-events-none bg-theme-background border border-theme-bubble2 rounded-lg px-3 py-2 shadow-lg z-10"
          style={{ left: tooltip.x + 10, top: tooltip.y - 40 }}
        >
          <p className="text-sm font-semibold text-theme-foreground">{tooltip.name}</p>
          <p className="text-xs text-theme-primary font-bold">{tooltip.count} clicks</p>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-4 mt-2 px-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-theme-primary opacity-60" />
          <span className="text-xs text-theme-secondary">Click volume (bubble size)</span>
        </div>
        {unknownCount > 0 && (
          <span className="text-xs text-theme-secondary">
            + {unknownCount} from unknown locations
          </span>
        )}
      </div>
    </div>
  );
}
