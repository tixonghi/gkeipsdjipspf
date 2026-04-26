'use client';

import { motion } from 'framer-motion';
import { AchievementBadge as BadgeType } from '@/lib/store';

interface AchievementBadgeProps {
  badge: BadgeType;
  index: number;
}

export function AchievementBadge({ badge, index }: AchievementBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl text-center transition-all ${
        badge.unlocked
          ? 'glass hover:shadow-lg hover:shadow-amber-500/10 cursor-pointer'
          : 'bg-surface/30 opacity-40 cursor-not-allowed'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
          badge.unlocked
            ? 'bg-amber-500/20 shadow-inner'
            : 'bg-surface-light/50'
        }`}
      >
        {badge.unlocked ? badge.icon : '🔒'}
      </div>
      <span className="text-[10px] font-medium text-foreground/80 leading-tight">
        {badge.name}
      </span>
      <span className="text-[9px] text-muted-foreground leading-tight">
        {badge.description}
      </span>
    </motion.div>
  );
}
