'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, ArrowRight, Camera, CheckCircle2, Flame, Star,
  TrendingUp, ChevronRight, Zap, Shield, Eye, Target,
  CalendarDays, Trophy, Activity, Timer,
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

import { useAppStore, ChatMessage } from '@/lib/store';
import {
  mockMetrics, mockChatMessages, mockAchievements, mockChecklist,
  mockWeeklyProgress, mockHeatmapData, mockFaceData, transformationTips,
} from '@/lib/mock-data';

import { SectionNav } from '@/components/section-nav';
import { RadialProgress } from '@/components/radial-progress';
import { MetricCard } from '@/components/metric-card';
import { FaceMeshOverlay } from '@/components/face-mesh-overlay';
import { BeforeAfterSlider } from '@/components/before-after-slider';
import { ChatInterface } from '@/components/chat-interface';
import { HeatmapCalendar } from '@/components/heatmap-calendar';
import { RadarChart } from '@/components/radar-chart';
import { AchievementBadge } from '@/components/achievement-badge';
import { PricingCard } from '@/components/pricing-card';
import { GoldenRatioViz } from '@/components/golden-ratio-viz';

// ============================================================
// HERO SECTION
// ============================================================
function HeroSection() {
  const { setCurrentTab, setHasScanned } = useAppStore();

  const features = [
    { icon: <ScanIcon />, title: 'ИИ-Анализ Лица', desc: '468 точек, 6 ключевых метрик' },
    { icon: <TargetIcon />, title: 'Chad Score', desc: 'RPG-оценка твоего потенциала' },
    { icon: <TrendingUpIcon />, title: 'Трекинг Прогресса', desc: 'Еженедельные отчёты и чек-листы' },
    { icon: <Sparkles className="w-5 h-5" />, title: 'AI-Коуч', desc: 'Персональные советы 24/7' },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 animate-gradient bg-gradient-to-br from-black via-amber-950/30 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.78_0.16_70/8%),transparent_70%)]" />

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-400/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light mb-8">
            <Sparkles size={14} className="text-amber-400" />
            <span className="text-xs text-amber-400 font-medium">AI-Powered Beauty & Health Coach</span>
          </div>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-foreground">Трансформация</span>
          <br />
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
            Лица
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Твой ИИ-коуч по красоте и здоровью. Анализ лица, персональный план трансформации и отслеживание прогресса.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <button
            onClick={() => setCurrentTab('scan')}
            className="group relative px-8 py-4 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition-all animate-glow text-lg"
          >
            <span className="flex items-center gap-2">
              Начать Анализ
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <button
            onClick={() => setCurrentTab('scorecard')}
            className="px-8 py-4 glass rounded-xl text-foreground font-medium hover:bg-surface-light transition-all"
          >
            Посмотреть демо
          </button>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="glass rounded-xl p-4 text-center hover:shadow-lg hover:shadow-amber-500/5 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto mb-3">
                {feat.icon}
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{feat.title}</h3>
              <p className="text-xs text-muted-foreground">{feat.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 glass rounded-xl p-6 max-w-lg mx-auto"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex -space-x-2">
              {['АМ', 'ДК', 'ОС', 'ВМ'].map((initials, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-amber-500/20 border-2 border-background flex items-center justify-center text-[10px] font-bold text-amber-400">
                  {initials}
                </div>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">+2,847 трансформаций</span>
          </div>
          <div className="flex gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-sm text-muted-foreground italic">&quot;За 3 месяца мой Chad Score вырос с 3.2 до 6.8. Результаты превзошли ожидания!&quot;</p>
          <p className="text-xs text-amber-400 mt-2">— Алексей М.</p>
        </motion.div>
      </div>
    </section>
  );
}

// Custom icon components to avoid naming conflict
function ScanIcon() {
  return <Camera size={20} />;
}
function TargetIcon() {
  return <Target size={20} />;
}
function TrendingUpIcon() {
  return <TrendingUp size={20} />;
}

// ============================================================
// FACE SCAN SECTION — Real Camera
// ============================================================
function FaceScanSection() {
  const {
    setCurrentTab, setHasScanned, setIsAnalyzing, hasScanned,
    setFaceData, setMetrics, setChatMessages, setCapturedPhoto, capturedPhoto,
  } = useAppStore();

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [showFlash, setShowFlash] = useState(false);
  const [scanPhase, setScanPhase] = useState<'idle' | 'camera' | 'scanning' | 'mesh' | 'done'>('idle');

  // Start camera
  const startCamera = useCallback(async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 854 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
      setScanPhase('camera');
    } catch {
      setCameraError('Не удалось получить доступ к камере. Разреши доступ и попробуй снова.');
    }
  }, []);

  // Stop camera
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  // Capture photo from video
  const handleCapture = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    // Flash animation
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 300);

    // Draw current video frame to canvas
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Mirror the image (selfie mode)
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    // Get base64
    const photoData = canvas.toDataURL('image/jpeg', 0.92);
    setCapturedPhoto(photoData);

    // Stop camera after capture
    stopCamera();

    // Start scanning animation
    setScanPhase('scanning');
    setIsAnalyzing(true);

    // Show mesh overlay
    setTimeout(() => {
      setScanPhase('mesh');
    }, 1500);

    // Show done
    setTimeout(() => {
      setScanPhase('done');
      setIsAnalyzing(false);
      setHasScanned(true);
      setFaceData(mockFaceData);
      setMetrics(mockMetrics);
      setChatMessages(mockChatMessages);
    }, 4000);

    // Navigate to transformation (show real photo result!)
    setTimeout(() => {
      setCurrentTab('transformation');
    }, 5200);
  }, [stopCamera, setCapturedPhoto, setIsAnalyzing, setHasScanned, setFaceData, setMetrics, setChatMessages, setCurrentTab]);

  // Already scanned — show captured photo with options
  if (hasScanned && capturedPhoto && scanPhase === 'idle') {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Твоё Фото</h2>
          <p className="text-muted-foreground">Анализ завершён — посмотри результаты</p>
        </motion.div>

        <div className="relative w-full max-w-sm">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-amber-500/30">
            <img src={capturedPhoto} alt="Captured face" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="glass-light text-xs px-3 py-1.5 rounded-full text-amber-400 font-medium">
                Chad Score: 4.2 / 10
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-6">
            <button
              onClick={() => setCurrentTab('transformation')}
              className="w-full px-6 py-3.5 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition-all animate-glow flex items-center justify-center gap-2"
            >
              <Eye size={18} />
              Посмотреть трансформацию
            </button>
            <div className="flex gap-3">
              <button
                onClick={() => setCurrentTab('scorecard')}
                className="flex-1 px-4 py-3 glass rounded-xl text-foreground font-medium hover:bg-surface-light transition-all"
              >
                Оценка
              </button>
              <button
                onClick={() => {
                  setHasScanned(false);
                  setCapturedPhoto(null);
                  setScanPhase('idle');
                }}
                className="flex-1 px-4 py-3 glass rounded-xl text-muted-foreground font-medium hover:bg-surface-light transition-all"
              >
                Переснять
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Скан Лица</h2>
        <p className="text-muted-foreground">
          {scanPhase === 'idle' ? 'Нажми чтобы включить камеру' :
           scanPhase === 'camera' ? 'Расположи лицо в рамке и нажми кнопку' :
           'Анализируем твоё лицо...'}
        </p>
      </motion.div>

      <div className="relative w-full max-w-sm">
        {/* Camera viewfinder */}
        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-surface border-2 border-border/50">
          {/* Live camera feed */}
          {cameraActive && scanPhase === 'camera' && (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transform: 'scaleX(-1)' }}
            />
          )}

          {/* Captured photo (shown during scanning/mesh/done phases) */}
          {capturedPhoto && (scanPhase === 'scanning' || scanPhase === 'mesh' || scanPhase === 'done') && (
            <img
              src={capturedPhoto}
              alt="Captured"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Placeholder when no camera */}
          {scanPhase === 'idle' && !cameraActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center">
                <Camera size={32} className="text-amber-400" />
              </div>
              <p className="text-sm text-muted-foreground text-center px-8">
                Нажми кнопку ниже, чтобы<br />активировать камеру
              </p>
            </div>
          )}

          {/* Face guide oval */}
          {(scanPhase === 'camera' || scanPhase === 'idle') && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[55%] h-[70%] rounded-[50%] border-2 border-dashed border-amber-400/30" />
            </div>
          )}

          {/* Corner guides */}
          {(scanPhase === 'camera' || scanPhase === 'idle') && (
            <>
              {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
                <div key={i} className={`absolute ${pos} w-6 h-6 pointer-events-none`}>
                  <div className={`absolute ${i % 2 === 0 ? 'left-0' : 'right-0'} top-0 w-6 h-0.5 bg-amber-400/50`} />
                  <div className={`absolute ${i < 2 ? 'top-0' : 'bottom-0'} ${i % 2 === 0 ? 'left-0' : 'right-0'} w-0.5 h-6 bg-amber-400/50`} />
                </div>
              ))}
            </>
          )}

          {/* Scanning animation line */}
          {scanPhase === 'scanning' && (
            <motion.div
              className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent z-20"
              initial={{ top: '0%' }}
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          {/* Face mesh overlay on captured photo */}
          {scanPhase === 'mesh' && capturedPhoto && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <FaceMeshOverlay faceData={mockFaceData} width={300} height={400} />
            </div>
          )}

          {/* Done overlay */}
          {scanPhase === 'done' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/50 z-20"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                >
                  <CheckCircle2 size={48} className="text-green-400 mx-auto mb-3" />
                </motion.div>
                <p className="text-lg font-semibold text-foreground">Анализ завершён!</p>
                <p className="text-sm text-muted-foreground mt-1">Показываем твою трансформацию...</p>
              </div>
            </motion.div>
          )}

          {/* Flash effect */}
          {showFlash && (
            <motion.div
              className="absolute inset-0 bg-white z-30"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </div>

        {/* Hidden canvas for photo capture */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Controls */}
        {scanPhase === 'idle' && !cameraActive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mt-6"
          >
            <button
              onClick={startCamera}
              className="px-8 py-4 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition-all animate-glow flex items-center gap-3 text-lg"
            >
              <Camera size={22} />
              Включить камеру
            </button>
          </motion.div>
        )}

        {scanPhase === 'camera' && cameraActive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mt-6 gap-4"
          >
            <button
              onClick={() => { stopCamera(); setScanPhase('idle'); }}
              className="px-5 py-3 glass rounded-xl text-muted-foreground font-medium hover:bg-surface-light transition-all"
            >
              Отмена
            </button>
            <button
              onClick={handleCapture}
              className="w-16 h-16 rounded-full bg-amber-500 hover:bg-amber-400 active:scale-95 transition-all shadow-lg shadow-amber-500/30 flex items-center justify-center"
            >
              <Camera size={24} className="text-black" />
            </button>
            <div className="w-[68px]" /> {/* Spacer for centering */}
          </motion.div>
        )}

        {scanPhase === 'scanning' && (
          <div className="text-center mt-6">
            <div className="flex items-center justify-center gap-2">
              <motion.div
                className="w-2 h-2 rounded-full bg-amber-400"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="text-sm text-amber-400">Анализируем 468 точек лица...</span>
            </div>
          </div>
        )}

        {/* Camera error */}
        {cameraError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 p-4 glass rounded-xl border border-red-500/30 text-center"
          >
            <p className="text-sm text-red-400">{cameraError}</p>
            <button
              onClick={startCamera}
              className="mt-2 text-xs text-amber-400 hover:text-amber-300 underline"
            >
              Попробовать снова
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ============================================================
// SCORECARD SECTION
// ============================================================
function ScorecardSection() {
  const { chadScore, metrics, faceData, capturedPhoto } = useAppStore();
  const displayMetrics = metrics.length > 0 ? metrics : mockMetrics;
  const displayFaceData = faceData || mockFaceData;

  return (
    <section className="min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Оценка Лица</h2>
          <p className="text-muted-foreground">RPG-стиль анализ твоего лица</p>
        </motion.div>

        {/* User photo + Main score */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-6 sm:p-8 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* User's captured photo */}
            {capturedPhoto && (
              <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-xl overflow-hidden border-2 border-amber-500/30 shrink-0">
                <img src={capturedPhoto} alt="Your face" className="w-full h-full object-cover" />
              </div>
            )}
            {/* Chad Score radial */}
            <div className="flex flex-col items-center">
              <RadialProgress
                current={chadScore.current}
                potential={chadScore.potential}
                size={180}
              />
              <div className="flex items-center gap-6 mt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{chadScore.current}</div>
                  <div className="text-xs text-muted-foreground">Текущий</div>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">{chadScore.potential}</div>
                  <div className="text-xs text-muted-foreground">Потенциал</div>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">+{((chadScore.potential - chadScore.current) / chadScore.current * 100).toFixed(0)}%</div>
                  <div className="text-xs text-muted-foreground">Рост</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {displayMetrics.map((metric, i) => (
            <MetricCard key={metric.id} metric={metric} index={i} />
          ))}
        </div>

        {/* Analysis panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Golden ratio + face analysis */}
          <GoldenRatioViz goldenRatio={displayFaceData.goldenRatio} symmetry={displayFaceData.symmetry} />

          {/* Asymmetry heatmap */}
          <div className="glass rounded-xl p-4 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Карта асимметрии</h3>
            <div className="relative w-full aspect-square max-w-[200px] mx-auto">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <ellipse cx="100" cy="100" rx="65" ry="85" fill="none" stroke="oklch(0.30 0.01 60)" strokeWidth={1} />
                {/* Left side zones */}
                <ellipse cx="75" cy="70" rx="15" ry="10" fill="#ef4444" opacity={0.2} />
                <ellipse cx="70" cy="100" rx="12" ry="8" fill="#f59e0b" opacity={0.15} />
                <ellipse cx="78" cy="130" rx="14" ry="8" fill="#ef4444" opacity={0.25} />
                {/* Right side zones */}
                <ellipse cx="125" cy="70" rx="15" ry="10" fill="#f59e0b" opacity={0.15} />
                <ellipse cx="130" cy="100" rx="12" ry="8" fill="#22c55e" opacity={0.1} />
                <ellipse cx="122" cy="130" rx="14" ry="8" fill="#f59e0b" opacity={0.15} />
                {/* Center line */}
                <line x1="100" y1="15" x2="100" y2="185" stroke="oklch(1 0 0 / 15%)" strokeWidth={0.5} strokeDasharray="4 4" />
              </svg>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-medium text-muted-foreground">Зоны асимметрии</h4>
              {[
                { zone: 'Левая скуловая область', diff: '12%', severity: 'high' },
                { zone: 'Носогубная складка', diff: '5%', severity: 'low' },
                { zone: 'Линия челюсти', diff: '8%', severity: 'medium' },
                { zone: 'Область глаз', diff: '3%', severity: 'low' },
              ].map((zone, i) => (
                <div key={i} className="flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">{zone.zone}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-foreground/80">{zone.diff}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      zone.severity === 'high' ? 'bg-red-400' : zone.severity === 'medium' ? 'bg-amber-400' : 'bg-green-400'
                    }`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TRANSFORMATION SECTION
// ============================================================
function TransformationSection() {
  const { transformationMode, setTransformationMode, capturedPhoto } = useAppStore();

  const modes: { id: '30' | '90' | 'max'; label: string; sublabel: string }[] = [
    { id: '30', label: '30 Дней', sublabel: 'Быстрый старт' },
    { id: '90', label: '90 Дней', sublabel: 'Основной план' },
    { id: 'max', label: 'Максимум', sublabel: 'Полный потенциал' },
  ];

  const tips = transformationTips[transformationMode];

  return (
    <section className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Визуализация Трансформации</h2>
          <p className="text-muted-foreground">Увидь свой потенциал</p>
        </motion.div>

        {/* Mode tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setTransformationMode(mode.id)}
              className={`flex flex-col items-center px-4 sm:px-6 py-3 rounded-xl transition-all ${
                transformationMode === mode.id
                  ? 'bg-amber-500/20 border border-amber-500/40 text-amber-400'
                  : 'glass text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="font-semibold text-sm">{mode.label}</span>
              <span className="text-[10px] opacity-70">{mode.sublabel}</span>
            </button>
          ))}
        </div>

        {/* Before/After slider */}
        <motion.div
          key={transformationMode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <BeforeAfterSlider
            beforeLabel="До"
            afterLabel={transformationMode === '30' ? '30 дней' : transformationMode === '90' ? '90 дней' : 'Максимум'}
            beforeImage={capturedPhoto}
            transformationMode={transformationMode}
          />
        </motion.div>

        {/* Transformation tips */}
        <div className="glass rounded-xl p-6 mb-8">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Zap size={16} className="text-amber-400" />
            Что изменится за {modes.find((m) => m.id === transformationMode)?.label.toLowerCase()}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tips.map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-2 text-sm"
              >
                <ChevronRight size={14} className="text-amber-400 shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{tip}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          {!capturedPhoto ? (
            <button
              onClick={() => useAppStore.getState().setCurrentTab('scan')}
              className="px-8 py-4 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition-all animate-glow"
            >
              <span className="flex items-center gap-2">
                <Camera size={20} />
                Сделать фото для трансформации
              </span>
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => useAppStore.getState().setCurrentTab('scorecard')}
                className="px-8 py-4 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition-all flex items-center justify-center gap-2"
              >
                <Eye size={20} />
                Посмотреть оценку
              </button>
              <button
                onClick={() => useAppStore.getState().setCurrentTab('scan')}
                className="px-8 py-4 glass rounded-xl text-foreground font-medium hover:bg-surface-light transition-all flex items-center justify-center gap-2"
              >
                <Camera size={20} />
                Переснять
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// PROGRESS SECTION
// ============================================================
function ProgressSection() {
  const { chadScore, checklistItems, toggleChecklistItem, weeklyProgress } = useAppStore();
  const displayChecklist = checklistItems.length > 0 ? checklistItems : mockChecklist;
  const displayProgress = weeklyProgress.length > 0 ? weeklyProgress : mockWeeklyProgress;
  const displayAchievements = mockAchievements;

  const streakDays = 42;
  const completedToday = displayChecklist.filter((c) => c.completed).length;

  const categoryIcons: Record<string, React.ReactNode> = {
    skin: <Sparkles size={14} className="text-amber-400" />,
    nutrition: <Flame size={14} className="text-orange-400" />,
    exercise: <Activity size={14} className="text-green-400" />,
    sleep: <Timer size={14} className="text-purple-400" />,
  };

  return (
    <section className="min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Прогресс</h2>
          <p className="text-muted-foreground">Отслеживай свою трансформацию</p>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-4 text-center"
          >
            <Flame size={20} className="text-orange-400 mx-auto mb-1" />
            <div className="text-2xl font-bold text-foreground">{streakDays}</div>
            <div className="text-xs text-muted-foreground">Дней подряд</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-xl p-4 text-center"
          >
            <Trophy size={20} className="text-amber-400 mx-auto mb-1" />
            <div className="text-2xl font-bold text-foreground">{displayAchievements.filter((a) => a.unlocked).length}</div>
            <div className="text-xs text-muted-foreground">Достижений</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-xl p-4 text-center"
          >
            <CheckCircle2 size={20} className="text-green-400 mx-auto mb-1" />
            <div className="text-2xl font-bold text-foreground">{completedToday}/{displayChecklist.length}</div>
            <div className="text-xs text-muted-foreground">Сегодня</div>
          </motion.div>
        </div>

        {/* Chad Score Over Time - Line chart */}
        <div className="glass rounded-xl p-4 sm:p-6 mb-8">
          <h3 className="text-sm font-semibold text-foreground mb-4">Chad Score во времени</h3>
          <div className="h-[200px] sm:h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={displayProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" />
                <XAxis
                  dataKey="date"
                  stroke="oklch(0.50 0.01 60)"
                  fontSize={10}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 10]}
                  stroke="oklch(0.50 0.01 60)"
                  fontSize={10}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(0.15 0.005 60)',
                    border: '1px solid oklch(1 0 0 / 10%)',
                    borderRadius: '8px',
                    color: 'oklch(0.95 0.01 60)',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="chadScore"
                  stroke="#d4a537"
                  strokeWidth={2.5}
                  dot={{ fill: '#d4a537', r: 4 }}
                  activeDot={{ r: 6, fill: '#fbbf24' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Heatmap */}
          <div className="glass rounded-xl p-4 sm:p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <CalendarDays size={16} className="text-amber-400" />
              Карта активности
            </h3>
            <HeatmapCalendar data={mockHeatmapData} />
          </div>

          {/* Radar chart */}
          <div className="glass rounded-xl p-4 sm:p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Shield size={16} className="text-amber-400" />
              Динамика метрик
            </h3>
            <RadarChart data={displayProgress} />
          </div>
        </div>

        {/* Daily checklist */}
        <div className="glass rounded-xl p-4 sm:p-6 mb-8">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-amber-400" />
            Чек-лист на сегодня
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {displayChecklist.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleChecklistItem(item.id)}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                  item.completed
                    ? 'bg-amber-500/10 border border-amber-500/20'
                    : 'bg-surface/50 hover:bg-surface-light'
                }`}
              >
                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ${
                  item.completed ? 'border-amber-400 bg-amber-400' : 'border-muted-foreground/30'
                }`}>
                  {item.completed && <CheckCircle2 size={12} className="text-black" />}
                </div>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {categoryIcons[item.category]}
                  <span className={`text-sm truncate ${item.completed ? 'text-amber-400 line-through' : 'text-foreground'}`}>
                    {item.text}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="glass rounded-xl p-4 sm:p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Trophy size={16} className="text-amber-400" />
            Достижения
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {displayAchievements.map((badge, i) => (
              <AchievementBadge key={badge.id} badge={badge} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COACH SECTION
// ============================================================
function CoachSection() {
  const { chatMessages, addChatMessage, setChatMessages } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);

  // Initialize with mock messages if empty
  useEffect(() => {
    if (chatMessages.length === 0) {
      setChatMessages(mockChatMessages);
    }
  }, [chatMessages.length, setChatMessages]);

  const handleSendMessage = useCallback(async (message: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
    };
    addChatMessage(userMsg);
    setIsLoading(true);

    try {
      const response = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: chatMessages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply,
        timestamp: new Date(),
      };
      addChatMessage(assistantMsg);
    } catch {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Произошла ошибка. Попробуй ещё раз. 🔄',
        timestamp: new Date(),
      };
      addChatMessage(errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [chatMessages, addChatMessage]);

  return (
    <section className="min-h-screen px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">ChadGPT</h2>
          <p className="text-muted-foreground">Твой персональный ИИ-коуч</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl overflow-hidden"
        >
          <ChatInterface onSendMessage={handleSendMessage} isLoading={isLoading} />
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// PRICING SECTION
// ============================================================
function PricingSection() {
  const plans = [
    {
      tier: 'free' as const,
      name: 'Бесплатно',
      price: '0₽',
      features: [
        '1 диагностика лица',
        'Базовый Chad Score',
        '1 улучшенное фото (с водяным знаком)',
        'Доступ к плану на 3 дня',
      ],
    },
    {
      tier: 'pro' as const,
      name: 'PRO',
      price: '999₽',
      period: '/мес',
      features: [
        'Безлимитная ИИ-обработка',
        'Еженедельный трекинг прогресса',
        'Интерактивный план питания и тренировок',
        'Чат с коучем (10 вопросов/мес)',
        'Полные отчёты по метрикам',
      ],
      popular: true,
    },
    {
      tier: 'ultra' as const,
      name: 'ULTRA',
      price: '1 999₽',
      period: '/мес',
      features: [
        'Всё из PRO',
        'Безлимитный ChadGPT',
        'Анализ тепловой карты прогресса',
        '3D визуализация лица',
        'Экспорт отчёта для косметолога',
        'Доступ к закрытому сообществу',
      ],
    },
  ];

  return (
    <section className="min-h-screen px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Тарифы</h2>
          <p className="text-muted-foreground">Выбери план трансформации</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <PricingCard
              key={plan.tier}
              tier={plan.tier}
              name={plan.name}
              price={plan.price}
              period={plan.period}
              features={plan.features}
              popular={plan.popular}
              index={i}
              onAction={() => {}}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function HomePage() {
  const { currentTab, setCurrentTab, hasScanned } = useAppStore();

  const renderSection = () => {
    switch (currentTab) {
      case 'landing':
        return <HeroSection />;
      case 'scan':
        return <FaceScanSection />;
      case 'scorecard':
        return <ScorecardSection />;
      case 'transformation':
        return <TransformationSection />;
      case 'progress':
        return <ProgressSection />;
      case 'coach':
        return <CoachSection />;
      case 'pricing':
        return <PricingSection />;
      default:
        return <HeroSection />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SectionNav
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        hasScanned={hasScanned}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
