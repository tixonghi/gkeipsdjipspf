'use client';

import { motion } from 'framer-motion';
import { Home, Scan, BarChart3, Repeat, TrendingUp, MessageCircle, CreditCard } from 'lucide-react';

interface SectionNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  hasScanned?: boolean;
}

const tabs = [
  { id: 'landing', label: 'Главная', icon: Home },
  { id: 'scan', label: 'Скан', icon: Scan },
  { id: 'scorecard', label: 'Оценка', icon: BarChart3 },
  { id: 'transformation', label: 'Трансформация', icon: Repeat },
  { id: 'progress', label: 'Прогресс', icon: TrendingUp },
  { id: 'coach', label: 'Коуч', icon: MessageCircle },
  { id: 'pricing', label: 'Тарифы', icon: CreditCard },
];

export function SectionNav({ currentTab, onTabChange, hasScanned }: SectionNavProps) {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'text-amber-400'
                    : 'text-muted-foreground hover:text-foreground/80'
                }`}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-amber-500/10 rounded-lg border border-amber-500/20"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
