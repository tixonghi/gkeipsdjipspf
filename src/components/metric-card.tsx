'use client';

import { motion } from 'framer-motion';
import { MetricData } from '@/lib/store';
import {
  Sparklines,
  SparklinesLine,
} from './sparklines';

interface MetricCardProps {
  metric: MetricData;
  index: number;
}

const colorMap: Record<string, { bar: string; bg: string; text: string; glow: string }> = {
  amber: { bar: 'bg-amber-500', bg: 'bg-amber-500/10', text: 'text-amber-500', glow: 'shadow-amber-500/20' },
  orange: { bar: 'bg-orange-500', bg: 'bg-orange-500/10', text: 'text-orange-500', glow: 'shadow-orange-500/20' },
  green: { bar: 'bg-green-500', bg: 'bg-green-500/10', text: 'text-green-500', glow: 'shadow-green-500/20' },
  red: { bar: 'bg-red-500', bg: 'bg-red-500/10', text: 'text-red-500', glow: 'shadow-red-500/20' },
  sky: { bar: 'bg-sky-400', bg: 'bg-sky-400/10', text: 'text-sky-400', glow: 'shadow-sky-400/20' },
  purple: { bar: 'bg-purple-500', bg: 'bg-purple-500/10', text: 'text-purple-500', glow: 'shadow-purple-500/20' },
};

export function MetricCard({ metric, index }: MetricCardProps) {
  const colors = colorMap[metric.color] || colorMap.amber;
  const currentPct = (metric.current / 10) * 100;
  const potentialPct = (metric.potential / 10) * 100;

  const statusLabel = metric.current >= 7 ? 'Хорошо' : metric.current >= 5 ? 'Средне' : 'Нужно работать';
  const statusColor = metric.current >= 7 ? 'text-green-400' : metric.current >= 5 ? 'text-yellow-400' : 'text-red-400';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`glass rounded-xl p-4 hover:shadow-lg ${colors.glow} transition-shadow duration-300`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-foreground text-sm">{metric.nameRu}</h3>
          <p className="text-xs text-muted-foreground">{metric.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium ${statusColor}`}>{statusLabel}</span>
          {/* Mini sparkline */}
          <div className="w-16 h-6">
            <Sparklines data={metric.trend} width={64} height={24}>
              <SparklinesLine color={colors.bar.replace('bg-', '').replace('-500', '') === 'sky' ? '#38bdf8' : colors.bar.includes('amber') ? '#f59e0b' : colors.bar.includes('orange') ? '#f97316' : colors.bar.includes('green') ? '#22c55e' : colors.bar.includes('red') ? '#ef4444' : '#a855f7'} />
            </Sparklines>
          </div>
        </div>
      </div>

      {/* Progress bars */}
      <div className="space-y-2">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Текущий</span>
            <span className={`font-bold ${colors.text}`}>{metric.current}/10</span>
          </div>
          <div className="h-2 rounded-full bg-surface-light overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${colors.bar}`}
              initial={{ width: 0 }}
              animate={{ width: `${currentPct}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 + index * 0.08 }}
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Потенциал</span>
            <span className="font-bold text-gold">{metric.potential}/10</span>
          </div>
          <div className="h-2 rounded-full bg-surface-light overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gold/30"
              initial={{ width: 0 }}
              animate={{ width: `${potentialPct}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 + index * 0.08 }}
            />
          </div>
        </div>
      </div>

      <p className="text-[10px] text-muted-foreground mt-2 leading-relaxed line-clamp-2">
        {metric.description}
      </p>
    </motion.div>
  );
}
