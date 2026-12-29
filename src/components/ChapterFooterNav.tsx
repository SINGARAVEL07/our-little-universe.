import { ArrowLeft, ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { CHAPTERS } from '../data/config';
import type { ChapterId } from '../types';

interface ChapterFooterNavProps {
  currentChapter: ChapterId;
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  onOpenMap: () => void;
  dark?: boolean;
}

export function ChapterFooterNav({
  currentChapter,
  isCompleted,
  onMarkComplete,
  onNavigate,
  onOpenMap,
  dark = false,
}: ChapterFooterNavProps) {
  const index = CHAPTERS.findIndex((c) => c.id === currentChapter);
  const prev = index > 0 ? CHAPTERS[index - 1] : null;
  const next = index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-24">
      <div
        className={`rounded-3xl border p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-paper ${
          dark
            ? 'bg-night-800/80 border-lavender-400/20 text-cream-50'
            : 'bg-cream-50/95 border-blush-200/80 text-ink'
        }`}
      >
        {/* Previous */}
        <div className="w-full sm:w-auto flex justify-start">
          {prev ? (
            <button
              type="button"
              onClick={() => onNavigate(prev.id)}
              className={`inline-flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-xl transition-colors ${
                dark ? 'hover:bg-night-700 text-cream-100' : 'hover:bg-blush-100/70 text-ink-soft'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="truncate max-w-[140px]">{prev.title}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenMap}
              className="inline-flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-xl hover:bg-blush-100/70 text-ink-soft transition-colors"
            >
              <Compass className="w-4 h-4" />
              Universe Map
            </button>
          )}
        </div>

        {/* Complete marker */}
        <button
          type="button"
          onClick={onMarkComplete}
          className={`inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-full border transition-all ${
            isCompleted
              ? 'bg-sage-100 border-sage-300 text-sage-700'
              : dark
              ? 'border-lavender-400/30 text-lavender-200 hover:bg-lavender-500/20'
              : 'border-blush-200 text-rosewood-700 hover:bg-blush-100/60'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Chapter Explored' : 'Mark Chapter Complete'}
        </button>

        {/* Next */}
        <div className="w-full sm:w-auto flex justify-end">
          {next ? (
            <button
              type="button"
              onClick={() => {
                onMarkComplete();
                onNavigate(next.id);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full bg-gradient-to-r from-blush-500 to-rosewood-500 hover:from-blush-600 hover:to-rosewood-700 text-white shadow-soft transition-all hover:scale-[1.02]"
            >
              <span>Next: {next.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenMap}
              className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full bg-blush-500 hover:bg-blush-600 text-white shadow-soft transition-all"
            >
              <Compass className="w-4 h-4" />
              Back to Map
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
