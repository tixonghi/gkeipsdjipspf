'use client';

import { motion } from 'framer-motion';

interface GoldenRatioVizProps {
  goldenRatio: number;
  symmetry: number;
}

export function GoldenRatioViz({ goldenRatio, symmetry }: GoldenRatioVizProps) {
  const pct = goldenRatio;

  return (
    <div className="glass rounded-xl p-4 space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Золотое сечение</h3>

      <div className="relative w-full aspect-[3/4] max-w-[200px] mx-auto">
        <svg viewBox="0 0 200 260" className="w-full h-full">
          {/* Face outline */}
          <ellipse
            cx="100"
            cy="125"
            rx="60"
            ry="80"
            fill="none"
            stroke="oklch(0.60 0.01 60)"
            strokeWidth={1}
          />

          {/* Horizontal thirds */}
          <motion.line
            x1="40" y1="72" x2="160" y2="72"
            stroke="#d4a537" strokeWidth={0.8} strokeDasharray="4 3"
            initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
            transition={{ delay: 0.3 }}
          />
          <motion.line
            x1="40" y1="140" x2="160" y2="140"
            stroke="#d4a537" strokeWidth={0.8} strokeDasharray="4 3"
            initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
            transition={{ delay: 0.5 }}
          />

          {/* Vertical fifths */}
          {[44, 76, 100, 124, 156].map((x, i) => (
            <motion.line
              key={i}
              x1={x} y1="45" x2={x} y2="205"
              stroke="#a855f7" strokeWidth={0.6} strokeDasharray="2 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={{ delay: 0.7 + i * 0.1 }}
            />
          ))}

          {/* Golden ratio spiral hint */}
          <motion.path
            d="M 100 50 Q 150 50 150 100 Q 150 150 100 150 Q 70 150 70 120"
            fill="none"
            stroke="#d4a537"
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{ duration: 2, ease: 'easeInOut', delay: 1 }}
          />

          {/* Center line */}
          <motion.line
            x1="100" y1="45" x2="100" y2="205"
            stroke="oklch(1 0 0 / 15%)"
            strokeWidth={0.5}
          />

          {/* Landmarks */}
          {[
            { x: 100, y: 50, label: 'Волосы' },
            { x: 100, y: 72, label: 'Брови' },
            { x: 100, y: 100, label: 'Нос' },
            { x: 100, y: 140, label: 'Губы' },
            { x: 100, y: 170, label: 'Подбородок' },
          ].map((point, i) => (
            <g key={i}>
              <motion.circle
                cx={point.x}
                cy={point.y}
                r={3}
                fill={pct >= 75 ? '#22c55e' : pct >= 50 ? '#d4a537' : '#f97316'}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1 }}
              />
            </g>
          ))}

          {/* Symmetry indicators */}
          <motion.text
            x="20" y="80" fontSize="8" fill="oklch(0.60 0.01 60)"
            initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
            transition={{ delay: 1.5 }}
          >
            1/3
          </motion.text>
          <motion.text
            x="20" y="148" fontSize="8" fill="oklch(0.60 0.01 60)"
            initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
            transition={{ delay: 1.5 }}
          >
            1/3
          </motion.text>
        </svg>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-surface/50 rounded-lg p-2.5 text-center">
          <div className="text-lg font-bold text-amber-400">{pct}%</div>
          <div className="text-[10px] text-muted-foreground">Золотое сечение</div>
        </div>
        <div className="bg-surface/50 rounded-lg p-2.5 text-center">
          <div className="text-lg font-bold text-purple-400">{symmetry}%</div>
          <div className="text-[10px] text-muted-foreground">Симметрия</div>
        </div>
      </div>

      {/* Key ratios */}
      <div className="space-y-2">
        <h4 className="text-xs font-medium text-muted-foreground">Ключевые пропорции</h4>
        {[
          { label: 'Расстояние между глазами', value: '46% ширины', ideal: '46%', ok: true },
          { label: 'Длина носа / высота лица', value: '33%', ideal: '33.3%', ok: true },
          { label: 'Ширина рта / ширина носа', value: '1.5x', ideal: '1.618x', ok: false },
          { label: 'Лоб / средняя треть / нижняя треть', value: '35/33/32', ideal: '33/33/33', ok: false },
        ].map((ratio, i) => (
          <div key={i} className="flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">{ratio.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-foreground/80">{ratio.value}</span>
              <span className={`w-1.5 h-1.5 rounded-full ${ratio.ok ? 'bg-green-400' : 'bg-orange-400'}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
