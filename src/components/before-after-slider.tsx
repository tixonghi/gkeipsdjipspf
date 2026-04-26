'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  beforeImage?: string | null;
  transformationMode?: '30' | '90' | 'max';
}

export function BeforeAfterSlider({
  beforeLabel = 'До',
  afterLabel = 'После',
  beforeImage = null,
  transformationMode = '90',
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handleMouseDown = useCallback(() => {
    isDragging.current = true;
  }, []);

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging.current) return;
      handleMove(e.clientX);
    },
    [handleMove]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      handleMove(e.touches[0].clientX);
    },
    [handleMove]
  );

  // CSS filters for "after" effect based on transformation mode
  const getAfterFilters = () => {
    switch (transformationMode) {
      case '30':
        return 'brightness(1.06) contrast(1.05) saturate(1.08) blur(0.3px)';
      case '90':
        return 'brightness(1.1) contrast(1.1) saturate(1.15) blur(0.5px)';
      case 'max':
        return 'brightness(1.15) contrast(1.15) saturate(1.25) blur(0.8px)';
      default:
        return 'brightness(1.1) contrast(1.1) saturate(1.15)';
    }
  };

  // If we have a real photo — show it with real transformation
  if (beforeImage) {
    return (
      <div className="relative w-full max-w-md mx-auto">
        <div
          ref={containerRef}
          className="relative w-full aspect-[3/4] rounded-xl overflow-hidden cursor-col-resize select-none"
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchMove={handleTouchMove}
          onTouchStart={handleMouseDown}
          onTouchEnd={handleMouseUp}
        >
          {/* "Before" — original photo */}
          <div className="absolute inset-0">
            <img
              src={beforeImage}
              alt="До"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>

          {/* "After" — enhanced photo with CSS filters (clipped from the left) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={beforeImage}
              alt="После"
              className="w-full h-full object-cover"
              style={{ filter: getAfterFilters() }}
              draggable={false}
            />
            {/* Warm golden tint overlay for the "after" side */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/8 via-transparent to-amber-300/5" />
            {/* Subtle skin-smoothing glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-amber-500/3 to-transparent" />
          </div>

          {/* Slider line */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white/80 z-10 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            {/* Slider handle */}
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center">
              <div className="flex gap-0.5">
                <div className="w-0.5 h-4 bg-gray-800 rounded-full" />
                <div className="w-0.5 h-4 bg-gray-800 rounded-full" />
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-3 left-3 z-20">
            <span className="glass-light text-xs px-2 py-1 rounded-full text-muted-foreground font-medium">{beforeLabel}</span>
          </div>
          <div className="absolute top-3 right-3 z-20">
            <span className="glass-light text-xs px-2 py-1 rounded-full text-amber-400 font-medium">{afterLabel}</span>
          </div>

          {/* Enhancement indicators */}
          <div className="absolute bottom-3 right-3 z-20">
            <span className="glass-light text-[10px] px-2 py-1 rounded-full text-amber-400/70">
              {transformationMode === '30' ? 'Лёгкое улучшение' :
               transformationMode === '90' ? 'Заметное улучшение' : 'Максимальный потенциал'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Fallback: no real photo — show SVG placeholder
  return (
    <div className="relative w-full max-w-md mx-auto">
      <div
        ref={containerRef}
        className="relative w-full aspect-[3/4] rounded-xl overflow-hidden cursor-col-resize select-none"
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
      >
        {/* "Before" side */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface via-surface-light to-surface flex items-center justify-center">
          <svg viewBox="0 0 200 260" className="w-3/4 h-3/4 opacity-30">
            <ellipse cx="100" cy="120" rx="65" ry="85" fill="none" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="80" cy="100" rx="10" ry="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="120" cy="100" rx="10" ry="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M 90 130 Q 100 140 110 130" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <line x1="75" y1="80" x2="90" y2="78" stroke="currentColor" strokeWidth="1.5" />
            <line x1="110" y1="78" x2="125" y2="80" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        {/* "After" side */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-amber-950/40 via-surface to-amber-900/20" />
          <svg viewBox="0 0 200 260" className="w-3/4 h-3/4 opacity-50">
            <ellipse cx="100" cy="118" rx="62" ry="82" fill="none" stroke="#d4a537" strokeWidth="2" />
            <ellipse cx="80" cy="100" rx="10" ry="6" fill="none" stroke="#d4a537" strokeWidth="1.5" />
            <ellipse cx="120" cy="100" rx="10" ry="6" fill="none" stroke="#d4a537" strokeWidth="1.5" />
            <path d="M 90 130 Q 100 142 110 130" fill="none" stroke="#d4a537" strokeWidth="1.5" />
            <line x1="75" y1="80" x2="90" y2="77" stroke="#d4a537" strokeWidth="1.5" />
            <line x1="110" y1="77" x2="125" y2="80" stroke="#d4a537" strokeWidth="1.5" />
            <path d="M 40 140 Q 55 190 100 200 Q 145 190 160 140" fill="none" stroke="#d4a537" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 to-transparent" />
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/80 z-10 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center">
            <div className="flex gap-0.5">
              <div className="w-0.5 h-4 bg-gray-800 rounded-full" />
              <div className="w-0.5 h-4 bg-gray-800 rounded-full" />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 z-20">
          <span className="glass-light text-xs px-2 py-1 rounded-full text-muted-foreground">{beforeLabel}</span>
        </div>
        <div className="absolute top-3 right-3 z-20">
          <span className="glass-light text-xs px-2 py-1 rounded-full text-amber-400">{afterLabel}</span>
        </div>

        {/* No photo hint */}
        <div className="absolute bottom-3 left-0 right-0 text-center z-20">
          <span className="glass-light text-[10px] px-3 py-1 rounded-full text-muted-foreground">
            Сделай фото для реальной трансформации
          </span>
        </div>
      </div>
    </div>
  );
}
