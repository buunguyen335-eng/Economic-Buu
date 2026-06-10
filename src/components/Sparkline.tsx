import React from 'react';
import { SparklineData } from '../types';

interface SparklineProps {
  data: SparklineData[];
  color: string;
}

export default function Sparkline({ data, color }: SparklineProps) {
  if (!data || data.length === 0) return null;

  const minVal = Math.min(...data.map(d => d.value));
  const maxVal = Math.max(...data.map(d => d.value));
  const range = maxVal - minVal || 1;

  // Let's layout the points over 120 width x 40 height SVG canvas
  const width = 140;
  const height = 42;
  const paddingY = 4;
  const points = data.map((d, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - paddingY - ((d.value - minVal) / range) * (height - 2 * paddingY);
    return { x, y, value: d.value, label: d.label };
  });

  // SVG path for line
  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Gradient area path
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  // Draw a dots on hover or highlight the last point
  const lastPoint = points[points.length - 1];

  // Map theme colors to CSS colors
  const strokeColor = color === 'cyan' ? '#22d3ee' : color === 'green' ? '#4ade80' : '#facc15';
  const gradId = `sparkline-grad-${color}-${Math.random().toString(36).substr(2, 5)}`;

  return (
    <div className="flex items-center space-x-3">
      <div className="relative" style={{ width, height }}>
        <svg viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.30" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.00" />
            </linearGradient>
          </defs>

          {/* Area under the path */}
          <path d={areaPath} fill={`url(#${gradId})`} />

          {/* Sparkline curve */}
          <path
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Glowing pulse on last marker */}
          <circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="3"
            fill={strokeColor}
            className="animate-pulse"
          />
          <circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="1.5"
            fill="#ffffff"
          />
        </svg>
      </div>

      <div className="text-right">
        <span className="text-[10px] font-mono text-slate-500 block">Biên độ</span>
        <span className="text-[10px] font-mono font-medium text-slate-300">
          {minVal.toFixed(1)} - {maxVal.toFixed(1)}%
        </span>
      </div>
    </div>
  );
}
