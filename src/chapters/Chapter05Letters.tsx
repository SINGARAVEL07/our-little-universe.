import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, MailOpen, Sparkles, X } from 'lucide-react';
import { COUPLE_CONFIG, LOVE_LETTERS } from '../data/config';
import { BotanicalDivider } from '../components/Illustrations';
import { ChapterFooterNav } from '../components/ChapterFooterNav';
import type { ChapterId, LoveLetter } from '../types';

const SEAL_STYLES: Record<LoveLetter['sealColor'], string> = {
  rose: 'bg-blush-500 border-blush-300',
  lavender: 'bg-lavender-500 border-lavender-300',
  sage: 'bg-sage-500 border-sage-300',
  butter: 'bg-butter-500 border-butter-200',
  plum: 'bg-rosewood-700 border-blush-300',
};

interface Chapter05LettersProps {
  openedLetters: string[];
  onOpenLetter: (id: string) => void;
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  onOpenMap: () => void;
  playSfx: (type: 'envelope' | 'sparkle' | 'click') => void;
}

export function Chapter05Letters({
  openedLetters,
  onOpenLetter,
  isCompleted,
  onMarkComplete,
  onNavigate,
  onOpenMap,
  playSfx,
}: Chapter05LettersProps) {
  const [activeLetter, setActiveLetter] = useState<LoveLetter | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);

  const handleSelectEnvelope = (letter: LoveLetter) => {
    playSfx('envelope');
    setOpeningId(letter.id);
    onOpenLetter(letter.id);
    window.setTimeout(() => {
      setActiveLetter(letter);
      setOpeningId(null);
    }, 340);
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-lavender-100/70 via-cream-100 to-blush-50/60 paper-texture pt-24 pb-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-lavender-500 font-semibold">
            Chapter 05 · Handwritten Letters
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-ink mt-2">
            The Little Things I Love
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-ink-soft mt-3">
            Ten sealed envelopes, written slowly and kept just for you. Open them in any order.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 border border-lavender-200 px-4 py-1.5 text-xs font-semibold text-lavender-500">
            <MailOpen className="w-3.5 h-3.5" />
            <span>
              {openedLetters.length} of {LOVE_LETTERS.length} envelopes opened
            </span>
          </div>
        </motion.div>

        <BotanicalDivider className="mb-10" />

        {/* Envelopes grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOVE_LETTERS.map((letter, idx) => {
            const isOpened = openedLetters.includes(letter.id);
            const isOpening = openingId === letter.id;
            return (
              <motion.button
                key={letter.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                whileHover={{ y: -6 }}
                onClick={() => handleSelectEnvelope(letter)}
                className="group relative text-left rounded-2xl bg-cream-50 border border-blush-200/80 shadow-paper overflow-hidden h-52 flex flex-col justify-between p-5 focus:outline-none"
              >
                {/* Envelope triangular flap */}
                <motion.div
                  animate={isOpening ? { rotateX: 165 } : { rotateX: 0 }}
                  transition={{ duration: 0.38, ease: 'easeInOut' }}
                  style={{
                    transformOrigin: 'top center',
                    clipPath: 'polygon(0 0, 100% 0, 50% 62%)',
                  }}
                  className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-blush-100/90 to-cream-200/90 border-b border-blush-200/60 pointer-events-none"
                />

                {/* Top corner status */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-ink-muted">
                    Letter {String(idx + 1).padStart(2, '0')}
                  </span>
                  {isOpened && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-sage-700 bg-sage-100 px-2 py-0.5 rounded-full">
                      <Check className="w-3 h-3" />
                      Read
                    </span>
                  )}
                </div>

                {/* Wax seal centered on flap */}
                <div
                  className={`relative z-10 mx-auto my-auto w-11 h-11 rounded-full border-2 text-white shadow-md flex items-center justify-center transition-transform group-hover:scale-110 ${
                    SEAL_STYLES[letter.sealColor]
                  }`}
                >
                  <Heart className="w-4 h-4 fill-white/90" />
                </div>

                {/* Envelope label */}
                <div className="relative z-10 text-center">
                  <h2 className="font-serif text-lg font-semibold text-ink leading-tight">
                    {letter.title}
                  </h2>
                  <p className="text-[11px] text-ink-muted mt-0.5">{letter.subtitle}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Opened letter modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-900/55 backdrop-blur-sm"
          >
            <motion.div
              key={activeLetter.id}
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 210, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[28px] stationery-lines border border-blush-200 shadow-2xl p-7 sm:p-11"
            >
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 p-2 rounded-full bg-cream-50/90 border border-blush-200 text-ink hover:bg-blush-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rosewood-500 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activeLetter.title}</span>
              </div>

              <p className="font-hand text-3xl text-rosewood-700 mb-5">
                {activeLetter.salutation}
              </p>

              <div className="space-y-4 font-serif text-xl text-ink leading-[1.75]">
                {activeLetter.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <p className="mt-6 text-sm italic text-ink-soft">{activeLetter.postscript}</p>

              <div className="mt-8 pt-4 border-t border-blush-200/70 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <p className="font-hand text-2xl text-rosewood-600">
                  {activeLetter.handwrittenLine}
                </p>
                <p className="font-serif italic text-base text-ink-muted">
                  — {COUPLE_CONFIG.yourName}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ChapterFooterNav
        currentChapter="letters"
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
        onNavigate={onNavigate}
        onOpenMap={onOpenMap}
      />
    </section>
  );
}
