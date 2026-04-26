'use client';

import { motion } from 'framer-motion';
import { Check, Crown, Zap } from 'lucide-react';

interface PricingCardProps {
  tier: 'free' | 'pro' | 'ultra';
  name: string;
  price: string;
  period?: string;
  features: string[];
  popular?: boolean;
  onAction: () => void;
  index: number;
}

export function PricingCard({ tier, name, price, period, features, popular, onAction, index }: PricingCardProps) {
  const tierStyles = {
    free: {
      border: 'border-border/50',
      button: 'bg-surface-light hover:bg-surface text-foreground',
      icon: null,
    },
    pro: {
      border: 'border-amber-500/40',
      button: 'bg-amber-500 hover:bg-amber-400 text-black font-semibold',
      icon: <Zap size={14} className="text-amber-400" />,
    },
    ultra: {
      border: 'border-purple-500/40',
      button: 'bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-semibold',
      icon: <Crown size={14} className="text-purple-400" />,
    },
  };

  const style = tierStyles[tier];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className={`relative glass rounded-2xl p-6 flex flex-col ${style.border} ${
        popular ? 'ring-1 ring-amber-500/30' : ''
      }`}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full animate-glow">
            Популярный
          </span>
        </div>
      )}

      <div className="flex items-center gap-2 mb-4">
        {style.icon}
        <h3 className="text-lg font-bold text-foreground">{name}</h3>
      </div>

      <div className="mb-6">
        <span className="text-3xl font-bold text-foreground">{price}</span>
        {period && <span className="text-sm text-muted-foreground ml-1">{period}</span>}
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <Check size={16} className="text-amber-400 shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={onAction}
        className={`w-full py-3 rounded-xl text-sm transition-all ${style.button}`}
      >
        {tier === 'free' ? 'Начать бесплатно' : 'Выбрать план'}
      </button>
    </motion.div>
  );
}
