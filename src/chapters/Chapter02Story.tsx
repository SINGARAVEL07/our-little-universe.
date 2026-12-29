import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Coffee,
  Flower2,
  Gift,
  Heart,
  Map as MapIcon,
  Moon,
  Music,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { STORY_MILESTONES } from '../data/config';
import { getPhotoById } from '../data/photos';
import { PhotoFrame } from '../components/PhotoFrame';
import { BotanicalDivider } from '../components/Illustrations';
import { ChapterFooterNav } from '../components/ChapterFooterNav';
import type { ChapterId, StoryMilestone } from '../types';

function MilestoneSymbol({ symbol, className = 'w-4 h-4' }: { symbol: StoryMilestone['symbol']; className?: string }) {
  switch (symbol) {
    case 'star':
      return <Star className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'coffee':
      return <Coffee className={className} />;
    case 'music':
      return <Music className={className} />;
    case 'map':
      return <MapIcon className={className} />;
    case 'flower':
      return <Flower2 className={className} />;
    case 'sparkle':
      return <Sparkles className={className} />;
    case 'moon':
      return <Moon className={className} />;
  }
}

const TONE_BG: Record<StoryMilestone['illustrationTone'], string> = {
  blush: 'bg-blush-100 text-rosewood-500 border-blush-200',
  lavender: 'bg-lavender-100 text-lavender-500 border-lavender-200',
  sage: 'bg-sage-100 text-sage-700 border-sage-300',
  butter: 'bg-butter-100 text-butter-500 border-butter-300',
};

interface Chapter02StoryProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  onOpenMap: () => void;
  playSfx: (type: 'click' | 'sparkle' | 'envelope') => void;
}

export function Chapter02Story({
  isCompleted,
  onMarkComplete,
  onNavigate,
  onOpenMap,
  playSfx,
}: Chapter02StoryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [revealSurprise, setRevealSurprise] = useState(false);

  const selected = selectedIndex !== null ? STORY_MILESTONES[selectedIndex] : null;
  const selectedPhoto = selected ? getPhotoById(selected.photoId) : undefined;

  const openMilestone = (idx: number) => {
    playSfx('click');
    setSelectedIndex(idx);
    setRevealSurprise(false);
  };

  const stepMilestone = (dir: -1 | 1) => {
    if (selectedIndex === null) return;
    const next = (selectedIndex + dir + STORY_MILESTONES.length) % STORY_MILESTONES.length;
    playSfx('click');
    setSelectedIndex(next);
    setRevealSurprise(false);
  };

  return (
    <section className="min-h-screen bg-cream-100 paper-texture pt-24 pb-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-rosewood-500 font-semibold">
            Chapter 02 · Illustrated Storybook
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-ink mt-2">
            Our Story
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-ink-soft mt-3">
            Every chapter holds a moment worth turning the page for. Tap any milestone to open its page.
          </p>
        </motion.div>

        <BotanicalDivider className="mb-12" />

        {/* Chronological winding timeline */}
        <div className="relative">
          {/* Vertical center spine on md+, left spine on mobile */}
          <div
            className="absolute top-2 bottom-2 left-6 md:left-1/2 -translate-x-1/2 w-[2px] border-l-2 border-dashed border-blush-300/80"
            aria-hidden="true"
          />

          <div className="space-y-8 md:space-y-12">
            {STORY_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55 }}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node marker */}
                  <button
                    type="button"
                    onClick={() => openMilestone(idx)}
                    aria-label={`Open ${milestone.title}`}
                    className={`absolute left-6 md:left-1/2 -translate-x-1/2 z-10 w-11 h-11 rounded-full border-4 border-cream-100 shadow-paper flex items-center justify-center transition-transform hover:scale-110 ${
                      TONE_BG[milestone.illustrationTone]
                    }`}
                  >
                    <MilestoneSymbol symbol={milestone.symbol} className="w-4 h-4" />
                  </button>

                  {/* Card */}
                  <div
                    className={`w-full md:w-[46%] pl-16 md:pl-0 ${
                      isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => openMilestone(idx)}
                      className="w-full text-left group rounded-3xl paper-card p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blush-300"
                    >
                      <div
                        className={`flex items-center gap-2 text-xs font-semibold text-rosewood-500 mb-1.5 ${
                          isLeft ? 'md:justify-end' : ''
                        }`}
                      >
                        <span className="uppercase tracking-widest">{milestone.chapterLabel}</span>
                        <span className="opacity-40">•</span>
                        <span className="text-ink-muted">{milestone.date}</span>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl text-ink group-hover:text-rosewood-700 transition-colors">
                        {milestone.title}
                      </h2>
                      <p className="text-sm text-ink-soft leading-relaxed mt-2">
                        {milestone.shortPreview}
                      </p>
                      <p className="font-hand text-lg text-rosewood-500 mt-3">
                        “{milestone.handwrittenNote}”
                      </p>
                      <div
                        className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blush-500 ${
                          isLeft ? 'md:float-right' : ''
                        }`}
                      >
                        <span>Open page</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <div className="clear-both" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Storybook page modal */}
      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-night-900/55 backdrop-blur-sm"
          >
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, rotateY: -6, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 230, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-cream-50 paper-texture border border-blush-200 shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close story page"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 border border-blush-200 text-ink hover:bg-blush-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left page: Polaroid photo */}
              <div className="p-6 sm:p-8 bg-gradient-to-br from-blush-50 via-cream-100 to-lavender-50 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-blush-200/70">
                <div className="w-full max-w-xs bg-white p-3.5 pb-6 rounded-sm shadow-polaroid -rotate-1">
                  {selectedPhoto ? (
                    <PhotoFrame photo={selectedPhoto} aspectClass="aspect-[4/5]" />
                  ) : (
                    <div className="aspect-[4/5] bg-blush-50 flex items-center justify-center rounded-sm text-rosewood-400">
                      <MilestoneSymbol symbol={selected.symbol} className="w-10 h-10" />
                    </div>
                  )}
                  <p className="font-hand text-xl text-center text-ink mt-3">
                    {selected.date} {selected.location ? `· ${selected.location}` : ''}
                  </p>
                </div>
              </div>

              {/* Right page: Storytelling text */}
              <div className="p-6 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rosewood-500">
                    <span>{selected.chapterLabel}</span>
                    <span className="opacity-40">•</span>
                    <span>
                      {selectedIndex + 1} / {STORY_MILESTONES.length}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-ink mt-2">
                    {selected.title}
                  </h2>
                  <p className="font-serif text-lg leading-relaxed text-ink-soft mt-4">
                    {selected.story}
                  </p>

                  <div className="mt-5 pl-4 border-l-2 border-blush-300">
                    <p className="font-hand text-2xl text-rosewood-600 leading-snug">
                      “{selected.handwrittenNote}”
                    </p>
                  </div>

                  {selected.surpriseMessage && (
                    <div className="mt-5">
                      {!revealSurprise ? (
                        <button
                          type="button"
                          onClick={() => {
                            playSfx('sparkle');
                            setRevealSurprise(true);
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-butter-100 hover:bg-butter-200 border border-butter-300 text-ink text-xs font-semibold px-4 py-2 transition-colors"
                        >
                          <Gift className="w-4 h-4 text-butter-500" />
                          Reveal little surprise note
                        </button>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="rounded-2xl bg-lavender-50 border border-lavender-200 p-4 text-sm text-ink"
                        >
                          <p className="text-[10px] uppercase tracking-widest font-bold text-lavender-500 mb-1">
                            Bonus Memory
                          </p>
                          <p className="leading-relaxed">{selected.surpriseMessage}</p>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>

                {/* Page flip controls */}
                <div className="mt-8 pt-4 border-t border-blush-200/70 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => stepMilestone(-1)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-rosewood-700 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous Page
                  </button>
                  <button
                    type="button"
                    onClick={() => stepMilestone(1)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-rosewood-600 hover:text-rosewood-700 transition-colors"
                  >
                    Next Page
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ChapterFooterNav
        currentChapter="story"
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
        onNavigate={onNavigate}
        onOpenMap={onOpenMap}
      />
    </section>
  );
}
