import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  Gift,
  Heart,
  KeyRound,
  Lock,
  Moon,
  Sparkles,
  Star,
  StickyNote,
  X,
} from 'lucide-react';
import { SECRET_EGGS, SECRET_UNLOCKED_MESSAGE } from '../data/config';
import { getPhotoById } from '../data/photos';
import { PhotoFrame } from '../components/PhotoFrame';
import { StarSparkle } from '../components/Illustrations';
import { ChapterFooterNav } from '../components/ChapterFooterNav';
import type { ChapterId, SecretEgg } from '../types';

function EggIcon({ type, className = 'w-5 h-5' }: { type: SecretEgg['type']; className?: string }) {
  switch (type) {
    case 'compliment':
      return <Star className={className} />;
    case 'message':
      return <KeyRound className={className} />;
    case 'photo':
      return <Camera className={className} />;
    case 'voucher':
      return <Gift className={className} />;
    case 'joke':
      return <StickyNote className={className} />;
    case 'letter':
      return <Moon className={className} />;
  }
}

const EGG_POSITIONS = [
  'top-[16%] left-[12%]',
  'top-[24%] right-[14%]',
  'top-[52%] left-[22%]',
  'top-[44%] right-[24%]',
  'bottom-[20%] left-[38%]',
  'bottom-[18%] right-[18%]',
];

interface Chapter07SecretRoomProps {
  foundEggs: string[];
  onDiscoverEgg: (id: string) => void;
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  onOpenMap: () => void;
  playSfx: (type: 'sparkle' | 'click' | 'envelope') => void;
}

export function Chapter07SecretRoom({
  foundEggs,
  onDiscoverEgg,
  isCompleted,
  onMarkComplete,
  onNavigate,
  onOpenMap,
  playSfx,
}: Chapter07SecretRoomProps) {
  const [activeEgg, setActiveEgg] = useState<SecretEgg | null>(null);
  const [showUnlockedLetter, setShowUnlockedLetter] = useState(false);

  const unlocked = foundEggs.length >= 3;

  const handleOpenEgg = (egg: SecretEgg) => {
    playSfx('sparkle');
    onDiscoverEgg(egg.id);
    setActiveEgg(egg);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-night-900 via-night-800 to-night-700 text-cream-50 pt-24 pb-6">
      {/* Subtle twinkling starfield */}
      {[
        { top: '8%', left: '8%', delay: '0s' },
        { top: '14%', left: '42%', delay: '0.8s' },
        { top: '20%', left: '84%', delay: '1.4s' },
        { top: '38%', left: '6%', delay: '0.5s' },
        { top: '62%', left: '92%', delay: '1.9s' },
        { top: '76%', left: '12%', delay: '1.1s' },
        { top: '82%', left: '68%', delay: '0.3s' },
      ].map((s, i) => (
        <span
          key={i}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          className="absolute text-butter-200/45 animate-twinkle pointer-events-none"
        >
          <StarSparkle className="w-3 h-3" />
        </span>
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-500/25 border border-lavender-300/35 text-lavender-200 text-[11px] uppercase tracking-[0.22em] font-semibold px-4 py-1.5">
            <Sparkles className="w-3.5 h-3.5 text-butter-200" />
            Chapter 07 · Hidden Observatory
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-cream-50 mt-4">
            The Secret Room
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-lavender-200/90 mt-3">
            You found the quiet corner tucked behind the stars. Six tiny secrets are hiding here — explore carefully.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-night-900/60 border border-lavender-400/25 px-4 py-1.5 text-xs font-semibold text-butter-200">
            <KeyRound className="w-3.5 h-3.5" />
            <span>
              {foundEggs.length} / {SECRET_EGGS.length} Easter eggs discovered
            </span>
          </div>
        </motion.div>

        {/* Interactive Night Observatory Canvas (desktop) */}
        <div className="hidden md:block relative w-full h-[340px] rounded-[30px] border border-lavender-400/25 bg-gradient-to-br from-night-900/80 via-night-800/70 to-lavender-500/15 shadow-2xl overflow-hidden mb-10">
          {/* Decorative constellation lines */}
          <svg viewBox="0 0 1000 340" className="absolute inset-0 w-full h-full opacity-25 pointer-events-none">
            <polyline
              points="130,65 390,260 740,155 850,85"
              fill="none"
              stroke="#fcebb3"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <polyline
              points="230,185 390,260 800,275"
              fill="none"
              stroke="#c5b4e2"
              strokeWidth="1.5"
              strokeDasharray="5 7"
            />
          </svg>

          {SECRET_EGGS.map((egg, idx) => {
            const found = foundEggs.includes(egg.id);
            return (
              <motion.button
                key={egg.id}
                type="button"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleOpenEgg(egg)}
                className={`absolute ${EGG_POSITIONS[idx]} group flex flex-col items-center gap-1.5 focus:outline-none`}
              >
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all ${
                    found
                      ? 'bg-butter-200/25 border-butter-200 text-butter-200 shadow-glow'
                      : 'bg-lavender-500/20 border-lavender-300/45 text-lavender-200 hover:border-butter-200 hover:text-butter-200 animate-pulse'
                  }`}
                >
                  <EggIcon type={egg.type} />
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-night-900/75 text-cream-100 border border-lavender-300/20">
                  {found ? egg.title : `Hidden clue #${idx + 1}`}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Clue cards grid (all sizes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {SECRET_EGGS.map((egg, idx) => {
            const found = foundEggs.includes(egg.id);
            return (
              <button
                key={egg.id}
                type="button"
                onClick={() => handleOpenEgg(egg)}
                className={`text-left rounded-2xl p-5 border transition-all ${
                  found
                    ? 'bg-lavender-500/18 border-butter-200/50 shadow-glow'
                    : 'bg-night-900/50 border-lavender-400/20 hover:border-lavender-300/50 hover:bg-night-900/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      found
                        ? 'bg-butter-200/25 text-butter-200'
                        : 'bg-lavender-500/20 text-lavender-200'
                    }`}
                  >
                    <EggIcon type={egg.type} className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-lavender-300/80">
                    {found ? 'Discovered' : `Secret 0${idx + 1}`}
                  </span>
                </div>
                <h2 className="font-serif text-xl text-cream-50">
                  {found ? egg.title : 'Tap to inspect clue'}
                </h2>
                <p className="text-xs text-lavender-200/80 mt-1.5 leading-relaxed">
                  {egg.clue}
                </p>
              </button>
            );
          })}
        </div>

        {/* Special hidden letter unlocked after finding 3+ secrets */}
        <div className="rounded-[28px] border border-butter-200/35 bg-gradient-to-br from-night-900/75 to-lavender-500/15 p-6 sm:p-8 text-center">
          {!unlocked ? (
            <div className="flex flex-col items-center">
              <Lock className="w-8 h-8 text-lavender-300 mb-3" />
              <h2 className="font-display text-2xl text-cream-50">
                A sealed vault rests beneath the stars
              </h2>
              <p className="text-sm text-lavender-200/80 mt-2 max-w-md">
                Discover {Math.max(0, 3 - foundEggs.length)} more secret
                {3 - foundEggs.length === 1 ? '' : 's'} above to unlock a hidden message.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Heart className="w-8 h-8 text-blush-300 fill-blush-400/50 mb-3" />
              <h2 className="font-display text-2xl sm:text-3xl text-butter-100">
                {SECRET_UNLOCKED_MESSAGE.title}
              </h2>
              {!showUnlockedLetter ? (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('envelope');
                    setShowUnlockedLetter(true);
                  }}
                  className="mt-5 rounded-full bg-butter-200 hover:bg-butter-100 text-night-900 font-bold text-sm px-6 py-3 shadow-glow transition-transform hover:scale-105"
                >
                  Open the Unlocked Message
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 max-w-xl text-center"
                >
                  <p className="font-serif text-xl text-cream-100 leading-relaxed">
                    {SECRET_UNLOCKED_MESSAGE.body}
                  </p>
                  <p className="font-hand text-2xl text-butter-200 mt-4">
                    {SECRET_UNLOCKED_MESSAGE.signature}
                  </p>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Easter egg reveal modal */}
      <AnimatePresence>
        {activeEgg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEgg(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[28px] bg-night-800 border border-butter-200/40 text-cream-50 p-7 sm:p-8 shadow-2xl text-center"
            >
              <button
                type="button"
                onClick={() => setActiveEgg(null)}
                aria-label="Close secret"
                className="absolute top-4 right-4 p-2 rounded-full bg-night-700 text-cream-100 hover:bg-night-900"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-12 h-12 rounded-2xl bg-butter-200/20 text-butter-200 flex items-center justify-center mx-auto mb-4">
                <EggIcon type={activeEgg.type} className="w-6 h-6" />
              </div>
              <p className="text-[11px] uppercase tracking-widest text-butter-200/80 font-bold">
                Secret Discovered
              </p>
              <h3 className="font-display text-2xl sm:text-3xl mt-1">{activeEgg.title}</h3>

              {activeEgg.photoId && getPhotoById(activeEgg.photoId) && (
                <div className="mt-4 max-w-[220px] mx-auto bg-white p-2 rounded-sm shadow-polaroid">
                  <PhotoFrame
                    photo={getPhotoById(activeEgg.photoId)!}
                    aspectClass="aspect-[4/5]"
                    showPlaceholderCaption={false}
                  />
                </div>
              )}

              <p className="font-serif text-xl leading-relaxed text-cream-100 mt-4">
                {activeEgg.content}
              </p>
              {activeEgg.subtext && (
                <p className="font-hand text-xl text-lavender-200 mt-3">{activeEgg.subtext}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ChapterFooterNav
        currentChapter="secret"
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
        onNavigate={onNavigate}
        onOpenMap={onOpenMap}
        dark
      />
    </section>
  );
}
