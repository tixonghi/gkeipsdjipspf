'use client';

import { motion } from 'framer-motion';

interface HeatmapCalendarProps {
  data: number[][];
}

const dayLabels = ['Пн', '', 'Ср', '', 'Пт', '', 'Вс'];

export function HeatmapCalendar({ data }: HeatmapCalendarProps) {
  const getColor = (val: number) => {
    if (val === 0) return 'bg-surface-light/50';
    if (val === 1) return 'bg-amber-500/30';
    return 'bg-amber-500/70';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Менее</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-surface-light/50" />
          <div className="w-3 h-3 rounded-sm bg-amber-500/30" />
          <div className="w-3 h-3 rounded-sm bg-amber-500/70" />
          <div className="w-3 h-3 rounded-sm bg-amber-500" />
        </div>
        <span>Более</span>
      </div>
      <div className="flex gap-1">
        {/* Day labels */}
        <div className="flex flex-col gap-1 mr-1">
          {dayLabels.map((label, i) => (
            <div key={i} className="w-5 h-3 flex items-center text-[9px] text-muted-foreground">
              {label}
            </div>
          ))}
        </div>
        {/* Heatmap grid */}
        <div className="flex gap-1">
          {data[0].map((_, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-1">
              {data.map((row, dayIdx) => (
                <motion.div
                  key={dayIdx}
                  className={`w-3 h-3 rounded-sm ${getColor(row[weekIdx])} hover:ring-1 hover:ring-amber-400/50 transition-all cursor-pointer`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: weekIdx * 0.03 + dayIdx * 0.01, duration: 0.2 }}
                  title={`Неделя ${weekIdx + 1}, ${dayLabels[dayIdx]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
