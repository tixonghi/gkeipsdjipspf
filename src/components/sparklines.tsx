'use client';

import React from 'react';

interface SparklinesProps {
  data: number[];
  width?: number;
  height?: number;
  children: React.ReactNode;
}

interface SparklinesLineProps {
  color?: string;
}

const SparklinesContext = React.createContext<{ data: number[]; width: number; height: number; max: number; min: number }>({
  data: [],
  width: 100,
  height: 30,
  max: 10,
  min: 0,
});

export function Sparklines({ data, width = 100, height = 30, children }: SparklinesProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  return (
    <SparklinesContext.Provider value={{ data, width, height, max, min }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {children}
      </svg>
    </SparklinesContext.Provider>
  );
}

export function SparklinesLine({ color = '#f59e0b' }: SparklinesLineProps) {
  const { data, width, height, max, min } = React.useContext(SparklinesContext);
  if (data.length < 2) return null;

  const range = max - min || 1;
  const step = width / (data.length - 1);

  const points = data.map((val, i) => ({
    x: i * step,
    y: height - ((val - min) / range) * height * 0.8 - height * 0.1,
  }));

  const pathData = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ');

  // Fill area
  const fillPath = `${pathData} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  return (
    <g>
      <path d={fillPath} fill={color} opacity={0.1} />
      <path d={pathData} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
