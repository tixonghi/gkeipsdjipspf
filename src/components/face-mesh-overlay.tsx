'use client';

import { motion } from 'framer-motion';
import { FaceData } from '@/lib/store';

interface FaceMeshOverlayProps {
  faceData: FaceData;
  width?: number;
  height?: number;
}

export function FaceMeshOverlay({ faceData, width = 300, height = 360 }: FaceMeshOverlayProps) {
  const { landmarks } = faceData;

  // Face outline connections (first 15 points)
  const outlineIndices = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 0];

  // Left eye (indices 15-18), Right eye (19-22)
  const leftEyeIndices = [15, 16, 17, 18, 15];
  const rightEyeIndices = [19, 20, 21, 22, 19];

  // Nose (indices 23-26)
  const noseIndices = [23, 24, 26, 25, 23];

  // Mouth outer (indices 27-31 -> 32-36)
  const mouthOuter = [27, 28, 29, 30, 31, 36, 35, 34, 33, 32, 27];

  // Eyebrows
  const leftBrow = [33, 34, 35, 36];
  const rightBrow = [37, 38, 39, 40];

  // Jaw
  const jawIndices = [41, 42, 43, 44, 45];

  const toPath = (indices: number[]) =>
    indices
      .map((i, idx) => {
        const p = landmarks[i];
        const x = (p.x / 100) * width;
        const y = (p.y / 100) * height;
        return idx === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
      })
      .join(' ');

  return (
    <div className="relative" style={{ width, height }}>
      <svg width={width} height={height} className="absolute inset-0">
        {/* Face outline */}
        <motion.path
          d={toPath(outlineIndices)}
          fill="none"
          stroke="oklch(0.78 0.16 70 / 40%)"
          strokeWidth={1.5}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />

        {/* Left eye */}
        <motion.path
          d={toPath(leftEyeIndices)}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        />

        {/* Right eye */}
        <motion.path
          d={toPath(rightEyeIndices)}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        />

        {/* Nose */}
        <motion.path
          d={toPath(noseIndices)}
          fill="none"
          stroke="#a855f7"
          strokeWidth={1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        />

        {/* Mouth */}
        <motion.path
          d={toPath(mouthOuter)}
          fill="none"
          stroke="#f97316"
          strokeWidth={1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        />

        {/* Left eyebrow */}
        <motion.path
          d={toPath(leftBrow)}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        />

        {/* Right eyebrow */}
        <motion.path
          d={toPath(rightBrow)}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.3, duration: 0.5 }}
        />

        {/* Jaw line */}
        <motion.path
          d={toPath(jawIndices)}
          fill="none"
          stroke="#f59e0b"
          strokeWidth={1.5}
          strokeDasharray="4 2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.4, duration: 0.5 }}
        />

        {/* Landmark dots */}
        {landmarks.map((p, i) => (
          <motion.circle
            key={i}
            cx={(p.x / 100) * width}
            cy={(p.y / 100) * height}
            r={2}
            fill="oklch(0.78 0.16 70)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.7 }}
            transition={{ delay: 0.5 + i * 0.02, duration: 0.3 }}
          />
        ))}

        {/* Golden ratio lines */}
        <motion.line
          x1={0} y1={height * 0.33} x2={width} y2={height * 0.33}
          stroke="#d4a537" strokeWidth={0.5} strokeDasharray="4 4"
          initial={{ opacity: 0 }} animate={{ opacity: 0.3 }}
          transition={{ delay: 2 }}
        />
        <motion.line
          x1={0} y1={height * 0.66} x2={width} y2={height * 0.66}
          stroke="#d4a537" strokeWidth={0.5} strokeDasharray="4 4"
          initial={{ opacity: 0 }} animate={{ opacity: 0.3 }}
          transition={{ delay: 2.1 }}
        />
      </svg>
    </div>
  );
}
