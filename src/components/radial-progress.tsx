'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface RadialProgressProps {
  current: number;
  potential: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export function RadialProgress({
  current,
  potential,
  max = 10,
  size = 220,
  strokeWidth = 14,
  label = 'Chad Score',
}: RadialProgressProps) {
  const [animatedCurrent, setAnimatedCurrent] = useState(0);
  const [animatedPotential, setAnimatedPotential] = useState(0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const timer1 = setTimeout(() => setAnimatedCurrent(current), 100);
    const timer2 = setTimeout(() => setAnimatedPotential(potential), 400);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [current, potential]);

  const currentOffset = circumference - (animatedCurrent / max) * circumference;
  const potentialOffset = circumference - (animatedPotential / max) * circumference;

  const currentColor = current >= 7 ? '#22c55e' : current >= 5 ? '#eab308' : '#f97316';
  const potentialColor = '#d4a537';

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="oklch(0.20 0.005 60)"
          strokeWidth={strokeWidth}
        />
        {/* Potential arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={potentialColor}
          strokeWidth={strokeWidth - 4}
          strokeDasharray={circumference}
          strokeDashoffset={potentialOffset}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: potentialOffset }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          opacity={0.3}
        />
        {/* Current arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={currentColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={currentOffset}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: currentOffset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{
            filter: `drop-shadow(0 0 8px ${currentColor}66)`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
        <div className="flex items-baseline gap-1">
          <motion.span
            className="text-4xl font-bold"
            style={{ color: currentColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {animatedCurrent.toFixed(1)}
          </motion.span>
          <span className="text-sm text-muted-foreground">/ {max}</span>
        </div>
        <span className="text-xs text-gold-dark mt-1">
          Потенциал: {potential.toFixed(1)}
        </span>
      </div>
    </div>
  );
}
