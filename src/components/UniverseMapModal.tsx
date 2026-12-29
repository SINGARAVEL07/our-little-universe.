import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Camera,
  Check,
  DoorOpen,
  Flame,
  Gamepad2,
  Mail,
  RotateCcw,
  Sparkles,
  Sunset,
  X,
} from 'lucide-react';
import { CHAPTERS, COUPLE_CONFIG, SECRET_EGGS } from '../data/config';
import type { ChapterId, ChapterMeta, ProgressState } from '../types';

function ChapterIcon({ name, className = 'w-4 h-4' }: { name: ChapterMeta['iconName']; className?: string }) {
  switch (name) {
    case 'door':
      return <DoorOpen className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'camera':
      return <Camera className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'mail':
      return <Mail className={className} />;
    case 'gamepad':
      return <Gamepad2 className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'sunset':
      return <Sunset className={className} />;
  }
}

interface UniverseMapModalProps {
  open: boolean;
  onClose: () => void;
  currentChapter: ChapterId;
  progress: ProgressState;
  onSelectChapter: (id: ChapterId) => void;
  onResetProgress: () => void;
}

export function UniverseMapModal({
  open,
  onClose,
  currentChapter,
  progress,
  onSelectChapter,
  onResetProgress,
}: UniverseMapModalProps) {
  const mainChapters = CHAPTERS.filter((c) => !c.isSecret);
  const completedCount = progress.completedChapters.filter((id) => id !== 'secret').length;
  const pct = Math.min(100, Math.round((completedCount / mainChapters.length) * 100));

  const pathPoints = mainChapters
    .map((c) => `${c.mapPosition.x * 10},${c.mapPosition.y * 4.2}`)
    .join(' ');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-night-900/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-cream-100 paper-texture border border-blush-200 shadow-2xl p-5 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-blush-500 font-semibold">
                  Interactive Atlas
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-ink mt-0.5">
                  Map of {COUPLE_CONFIG.siteTitle}
                </h2>
                <p className="text-sm text-ink-soft mt-1">
                  Travel freely or follow the path from Chapter 01 to 08. Estimated journey: {COUPLE_CONFIG.estimatedDuration}.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close map"
                className="p-2 rounded-full bg-white/80 border border-blush-200 text-ink hover:bg-blush-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="mb-6 rounded-2xl bg-white/75 border border-blush-200/70 p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs font-semibold text-ink-soft mb-1.5">
                  <span>Journey Progress</span>
                  <span>
                    {completedCount} of {mainChapters.length} chapters explored ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-blush-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-blush-400 via-lavender-400 to-rosewood-500"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-lavender-500 bg-lavender-100/80 px-3 py-2 rounded-xl self-start sm:self-auto">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {progress.foundEggs.length} / {SECRET_EGGS.length} secrets found
                </span>
              </div>
            </div>

            {/* Illustrated Map Canvas (Desktop/Tablet) */}
            <div className="hidden md:block relative w-full h-[340px] rounded-3xl overflow-hidden border border-blush-200/80 bg-gradient-to-br from-lavender-50 via-cream-100 to-blush-50 mb-6 shadow-inner">
              {/* Soft decorative islands/hills */}
              <svg viewBox="0 0 1000 420" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <ellipse cx="140" cy="340" rx="180" ry="70" fill="#eaf1ec" fillOpacity="0.8" />
                <ellipse cx="430" cy="320" rx="210" ry="85" fill="#fcecf0" fillOpacity="0.7" />
                <ellipse cx="770" cy="280" rx="230" ry="110" fill="#efeaf8" fillOpacity="0.65" />
                <ellipse cx="520" cy="110" rx="160" ry="60" fill="#fef7df" fillOpacity="0.75" />
                {/* Dotted storybook route */}
                <polyline
                  points={pathPoints}
                  fill="none"
                  stroke="#d48a9c"
                  strokeWidth="3.5"
                  strokeDasharray="8 10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.75"
                />
                {/* Faint secret path */}
                <line
                  x1="660"
                  y1="268"
                  x2="600"
                  y2="352"
                  stroke="#a48dcd"
                  strokeWidth="2.5"
                  strokeDasharray="5 8"
                  opacity="0.65"
                />
              </svg>

              {CHAPTERS.map((ch) => {
                const isActive = ch.id === currentChapter;
                const isDone = progress.completedChapters.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.id);
                      onClose();
                    }}
                    style={{ left: `${ch.mapPosition.x}%`, top: `${ch.mapPosition.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center focus:outline-none"
                  >
                    <motion.div
                      whileHover={{ scale: 1.12, y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      className={`relative w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-paper border-2 transition-all ${
                        isActive
                          ? 'border-white ring-4 ring-blush-300/60 scale-110'
                          : 'border-white/90'
                      } ${ch.isSecret ? 'rounded-full' : ''}`}
                      style={{ backgroundColor: ch.accent }}
                    >
                      <ChapterIcon name={ch.iconName} className="w-5 h-5" />
                      {isDone && (
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-sage-500 text-white flex items-center justify-center border-2 border-white">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </motion.div>
                    <div
                      className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap shadow-sm border ${
                        isActive
                          ? 'bg-rosewood-700 text-white border-rosewood-700'
                          : 'bg-white/92 text-ink border-blush-200/70'
                      }`}
                    >
                      {ch.number} · {ch.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Chapter cards list (visible on all sizes, primary on mobile) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {CHAPTERS.map((ch) => {
                const isActive = ch.id === currentChapter;
                const isDone = progress.completedChapters.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.id);
                      onClose();
                    }}
                    className={`text-left rounded-2xl p-3.5 border transition-all flex items-start gap-3 ${
                      isActive
                        ? 'bg-white border-blush-400 shadow-soft'
                        : 'bg-white/70 border-blush-200/60 hover:bg-white hover:border-blush-300'
                    }`}
                  >
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                      style={{ backgroundColor: ch.accent }}
                    >
                      <ChapterIcon name={ch.iconName} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                          Ch. {ch.number}
                        </span>
                        {isDone ? (
                          <span className="text-[10px] font-semibold text-sage-700 bg-sage-100 px-1.5 py-0.5 rounded-full">
                            Done
                          </span>
                        ) : (
                          <span className="text-[10px] text-ink-muted">{ch.estimatedMinutes}</span>
                        )}
                      </div>
                      <p className="font-serif text-[15px] font-semibold text-ink leading-tight mt-0.5 truncate">
                        {ch.title}
                      </p>
                      <p className="text-[11px] text-ink-soft leading-snug mt-0.5 line-clamp-2">
                        {ch.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer actions */}
            <div className="mt-5 pt-4 border-t border-blush-200/60 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
              <span>Tip: Click any destination to revisit it whenever you like.</span>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset your saved journey progress, favorites, and bucket list checks?')) {
                    onResetProgress();
                  }
                }}
                className="inline-flex items-center gap-1.5 text-ink-soft hover:text-rosewood-700 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset progress
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
