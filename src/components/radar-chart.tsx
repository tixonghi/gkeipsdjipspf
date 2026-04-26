'use client';

import { ResponsiveContainer, RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { WeeklyProgress } from '@/lib/store';

interface RadarChartProps {
  data: WeeklyProgress[];
}

export function RadarChart({ data }: RadarChartProps) {
  const latest = data[data.length - 1];
  const initial = data[0];

  const chartData = [
    { metric: 'Скулы', current: latest.metrics.bone, initial: initial.metrics.bone },
    { metric: 'Челюсть', current: latest.metrics.jawline, initial: initial.metrics.jawline },
    { metric: 'Кожа', current: latest.metrics.skin, initial: initial.metrics.skin },
    { metric: 'Отёчность', current: latest.metrics.leanness, initial: initial.metrics.leanness },
    { metric: 'Глаза', current: latest.metrics.eyes, initial: initial.metrics.eyes },
    { metric: 'Симметрия', current: latest.metrics.symmetry, initial: initial.metrics.symmetry },
  ];

  return (
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadar data={chartData} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="oklch(1 0 0 / 8%)" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fill: 'oklch(0.60 0.01 60)', fontSize: 11 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 10]}
            tick={{ fill: 'oklch(0.40 0.01 60)', fontSize: 9 }}
            axisLine={false}
          />
          <Radar
            name="Начало"
            dataKey="initial"
            stroke="oklch(0.40 0.01 60)"
            fill="oklch(0.40 0.01 60)"
            fillOpacity={0.15}
            strokeWidth={1}
          />
          <Radar
            name="Сейчас"
            dataKey="current"
            stroke="#d4a537"
            fill="#d4a537"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: 'oklch(0.60 0.01 60)' }}
          />
        </RechartsRadar>
      </ResponsiveContainer>
    </div>
  );
}
