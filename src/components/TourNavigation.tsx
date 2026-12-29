import { Compass, Check, Sparkles, MapPin } from 'lucide-react';
import { CHAPTERS } from '../data/config';
import type { ChapterId, ProgressState } from '../types';

interface TourNavigationProps {
  currentChapter: ChapterId;
  progress: ProgressState;
  onOpenMap: () => void;
  onNavigate: (id: ChapterId) => void;
  dark?: boolean;
}

export function TourNavigation({
  currentChapter,
  progress,
  onOpenMap,
  onNavigate,
  dark = false,
}: TourNavigationProps) {
  const currentMeta = CHAPTERS.find((c) => c.id === currentChapter) ?? CHAPTERS[0];
  const visibleChapters = CHAPTERS.filter((c) => !c.isSecret);
  const completedCount = progress.completedChapters.filter((id) => id !== 'secret').length;
  const pct = Math.min(100, Math.round((completedCount / visibleChapters.length) * 100));

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none px-3 sm:px-5 pt-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
        {/* Current destination pill */}
        <button
          type="button"
          onClick={onOpenMap}
          className={`pointer-events-auto flex items-center gap-2.5 rounded-full pl-2 pr-3.5 py-1.5 border shadow-paper backdrop-blur-md transition-all hover:scale-[1.02] ${
            dark
              ? 'bg-night-800/88 border-lavender-400/25 text-cream-50'
              : 'bg-cream-50/92 border-blush-200/80 text-ink'
          }`}
        >
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-bold shadow-sm"
            style={{ backgroundColor: currentMeta.accent }}
          >
            {currentMeta.number}
          </span>
          <div className="text-left leading-tight">
            <p className="text-[10px] uppercase tracking-widest opacity-60 font-semibold hidden sm:block">
              Our Little Universe
            </p>
            <p className="text-xs sm:text-[13px] font-semibold truncate max-w-[140px] sm:max-w-none">
              {currentMeta.title}
            </p>
          </div>
        </button>

        {/* Center mini chapter dots (desktop) */}
        <nav
          aria-label="Chapter progress"
          className={`pointer-events-auto hidden md:flex items-center gap-1.5 rounded-full px-3 py-2 border shadow-paper backdrop-blur-md ${
            dark
              ? 'bg-night-800/85 border-lavender-400/20'
              : 'bg-cream-50/88 border-blush-200/70'
          }`}
        >
          {CHAPTERS.map((ch) => {
            const isActive = ch.id === currentChapter;
            const isDone = progress.completedChapters.includes(ch.id);
            const isVisited = progress.visitedChapters.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                title={`${ch.number} — ${ch.title}`}
                aria-label={`Go to ${ch.title}`}
                className={`relative group flex items-center justify-center rounded-full transition-all ${
                  isActive ? 'w-7 h-5' : 'w-5 h-5 hover:scale-110'
                }`}
              >
                {ch.isSecret ? (
                  <Sparkles
                    className={`w-3.5 h-3.5 transition-colors ${
                      isActive
                        ? 'text-butter-300'
                        : isDone || progress.foundEggs.length > 0
                        ? 'text-lavender-400'
                        : 'text-ink-muted/40'
                    }`}
                  />
                ) : isDone && !isActive ? (
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center text-white"
                    style={{ backgroundColor: ch.accent }}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                ) : (
                  <span
                    className={`rounded-full transition-all ${
                      isActive
                        ? 'w-5 h-2.5'
                        : isVisited
                        ? 'w-2.5 h-2.5 opacity-80'
                        : 'w-2 h-2 opacity-35'
                    }`}
                    style={{
                      backgroundColor: isActive || isVisited ? ch.accent : dark ? '#c5b4e2' : '#b85d76',
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Map & progress button */}
        <button
          type="button"
          onClick={onOpenMap}
          className={`pointer-events-auto flex items-center gap-2 rounded-full px-3.5 py-2 border shadow-paper backdrop-blur-md transition-all hover:scale-[1.03] ${
            dark
              ? 'bg-night-800/88 border-lavender-400/25 text-cream-50'
              : 'bg-cream-50/92 border-blush-200/80 text-ink'
          }`}
        >
          <Compass className="w-4 h-4 text-blush-500" />
          <span className="text-xs font-semibold">Map</span>
          <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-blush-100 text-rosewood-700">
            {pct}%
          </span>
          {progress.foundEggs.length > 0 && (
            <span className="hidden sm:inline-flex items-center gap-0.5 text-[11px] font-semibold text-lavender-500">
              <MapPin className="w-3 h-3" />
              {progress.foundEggs.length}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
