import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Plus, Sparkles, Star } from 'lucide-react';
import { BUCKET_LIST_ITEMS, FINALE_LETTER, VISION_BOARD_2027 } from '../data/config';
import { BotanicalDivider, StarSparkle, TinyCottage } from '../components/Illustrations';
import { ChapterFooterNav } from '../components/ChapterFooterNav';
import type { BucketListItem, ChapterId } from '../types';

interface Chapter08FinaleProps {
  bucketChecked: string[];
  customBucketItems: BucketListItem[];
  onToggleBucketItem: (id: string) => void;
  onAddBucketItem: (item: BucketListItem) => void;
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  onOpenMap: () => void;
  playSfx: (type: 'sparkle' | 'envelope' | 'click') => void;
}

export function Chapter08Finale({
  bucketChecked,
  customBucketItems,
  onToggleBucketItem,
  onAddBucketItem,
  isCompleted,
  onMarkComplete,
  onNavigate,
  onOpenMap,
  playSfx,
}: Chapter08FinaleProps) {
  const [newIdea, setNewIdea] = useState('');
  const [revealedLast, setRevealedLast] = useState(false);

  const allItems = [...BUCKET_LIST_ITEMS, ...customBucketItems];

  const handleAddIdea = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newIdea.trim();
    if (!trimmed) return;
    playSfx('sparkle');
    onAddBucketItem({
      id: `custom-${Date.now()}`,
      text: trimmed,
      category: 'Adventure',
    });
    setNewIdea('');
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-lavender-200/75 via-blush-200/70 to-butter-100/85 pt-24 pb-6">
      {/* Twinkling sunset stars appearing at top */}
      {[
        { top: '6%', left: '16%', delay: '0s' },
        { top: '10%', left: '72%', delay: '0.9s' },
        { top: '16%', left: '44%', delay: '1.5s' },
        { top: '12%', left: '88%', delay: '0.4s' },
        { top: '20%', left: '24%', delay: '1.2s' },
      ].map((s, i) => (
        <span
          key={i}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          className="absolute text-white/90 animate-twinkle pointer-events-none"
        >
          <StarSparkle className="w-3.5 h-3.5" />
        </span>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Illustrated sunset cottage hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center flex flex-col items-center"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-rosewood-700 font-semibold">
            Chapter 08 · The Horizon
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-ink mt-2">
            {FINALE_LETTER.heading}
          </h1>
          <p className="font-serif italic text-xl text-ink-soft mt-2">
            {FINALE_LETTER.subheading}
          </p>

          <div className="mt-6 animate-float-slow">
            <TinyCottage className="w-56 sm:w-64 drop-shadow-md" />
          </div>
        </motion.div>

        {/* Personal reflection letter */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[30px] paper-card washi-tape p-7 sm:p-11"
        >
          <div className="space-y-4 font-serif text-xl leading-[1.78] text-ink">
            {FINALE_LETTER.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <BotanicalDivider className="my-8" />

          <h2 className="font-display text-xl sm:text-2xl text-ink mb-4 text-center">
            Little promises I want to keep
          </h2>
          <ul className="space-y-2.5 max-w-xl mx-auto">
            {FINALE_LETTER.promises.map((promise, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-ink-soft bg-blush-50/75 rounded-2xl px-4 py-3 border border-blush-200/60"
              >
                <Star className="w-4 h-4 text-blush-500 shrink-0 mt-0.5 fill-blush-300" />
                <span>{promise}</span>
              </li>
            ))}
          </ul>
        </motion.article>

        {/* 2027 Vision Board */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="rounded-[30px] bg-white/90 border-2 border-butter-300/80 shadow-paper p-6 sm:p-9"
        >
          <div className="text-center max-w-2xl mx-auto mb-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-butter-100 border border-butter-300 text-ink text-[11px] uppercase tracking-[0.2em] font-bold px-4 py-1.5">
              <Sparkles className="w-3.5 h-3.5 text-butter-500" />
              Manifesting Together
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-ink mt-3">
              Our 2027 Vision Board
            </h2>
            <p className="font-serif italic text-lg text-ink-soft mt-2">
              Tap any card to stamp it as claimed & manifested. Every promise here is for Bona & Tutu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VISION_BOARD_2027.map((card, idx) => {
              const manifested = bucketChecked.includes(card.id);
              const toneClass =
                card.tone === 'blush'
                  ? 'bg-blush-50 border-blush-200'
                  : card.tone === 'lavender'
                  ? 'bg-lavender-50 border-lavender-200'
                  : card.tone === 'sage'
                  ? 'bg-sage-100/75 border-sage-300'
                  : 'bg-butter-100/80 border-butter-300/80';
              const rot = idx % 3 === 0 ? '-rotate-[0.6deg]' : idx % 3 === 1 ? 'rotate-[0.6deg]' : '';
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    playSfx('sparkle');
                    onToggleBucketItem(card.id);
                  }}
                  className={`text-left rounded-2xl p-5 border-2 transition-all duration-300 hover:rotate-0 hover:-translate-y-1 shadow-sm flex flex-col justify-between ${toneClass} ${rot} ${
                    manifested ? 'ring-2 ring-sage-500/60' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                        {card.category}
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          manifested
                            ? 'bg-sage-500 border-sage-500 text-white'
                            : 'bg-white/80 border-blush-300'
                        }`}
                      >
                        {manifested && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                    </div>
                    <h3 className="font-display text-xl text-ink leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-soft leading-relaxed mt-2">
                      {card.note}
                    </p>
                  </div>
                  <p className="mt-3 text-[11px] font-semibold text-rosewood-600">
                    {manifested ? 'Manifested for 2027 ✨' : 'Tap to claim for 2027'}
                  </p>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive Bucket List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[30px] bg-white/88 border border-blush-200 shadow-paper p-6 sm:p-9"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <p className="text-[11px] uppercase tracking-widest font-bold text-rosewood-500">
                Our Future Adventures
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-ink mt-0.5">
                {FINALE_LETTER.bucketListTitle}
              </h2>
            </div>
            <span className="text-xs font-semibold text-sage-700 bg-sage-100 px-3 py-1.5 rounded-full self-start sm:self-auto">
              {allItems.filter((item) => bucketChecked.includes(item.id)).length} / {allItems.length} checked
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {allItems.map((item) => {
              const checked = bucketChecked.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    onToggleBucketItem(item.id);
                  }}
                  className={`text-left rounded-2xl p-3.5 border flex items-start gap-3 transition-all ${
                    checked
                      ? 'bg-sage-100/75 border-sage-300 text-sage-700'
                      : 'bg-cream-50 border-blush-200/70 hover:bg-blush-50/70 text-ink'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      checked
                        ? 'bg-sage-500 border-sage-500 text-white'
                        : 'bg-white border-blush-300'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium leading-snug ${
                        checked ? 'line-through opacity-80' : ''
                      }`}
                    >
                      {item.text}
                    </p>
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">
                      {item.category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Add new bucket list idea locally */}
          <form onSubmit={handleAddIdea} className="mt-5 flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={newIdea}
              onChange={(e) => setNewIdea(e.target.value)}
              placeholder="Add another idea we should do together..."
              className="flex-1 rounded-full bg-cream-100 border border-blush-200 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-blush-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-rosewood-700 hover:bg-rosewood-900 text-white text-xs font-semibold px-5 py-2.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Idea
            </button>
          </form>
        </motion.div>

        {/* Final Reveal */}
        <div className="text-center py-6">
          <AnimatePresence mode="wait">
            {!revealedLast ? (
              <motion.button
                key="last-btn"
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  playSfx('sparkle');
                  onMarkComplete();
                  setRevealedLast(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-500 to-rosewood-700 text-white font-semibold text-base px-8 py-4 shadow-xl"
              >
                <Sparkles className="w-5 h-5" />
                {FINALE_LETTER.lastThingButtonLabel}
              </motion.button>
            ) : (
              <motion.div
                key="last-reveal"
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                className="max-w-2xl mx-auto rounded-[32px] bg-cream-50/96 border-2 border-blush-300 shadow-2xl p-8 sm:p-11"
              >
                <Heart className="w-9 h-9 text-blush-500 fill-blush-300 mx-auto mb-4" />
                <h2 className="font-display text-2xl sm:text-3xl text-ink">
                  {FINALE_LETTER.finalRevealTitle}
                </h2>
                <p className="font-serif text-xl sm:text-2xl text-ink-soft leading-relaxed mt-4">
                  {FINALE_LETTER.finalRevealMessage}
                </p>
                <BotanicalDivider className="my-7" />
                <p className="font-display italic text-xl sm:text-2xl text-rosewood-700">
                  “{FINALE_LETTER.closingLine}”
                </p>
                <p className="font-hand text-3xl text-blush-600 mt-4">
                  {FINALE_LETTER.signOff}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ChapterFooterNav
        currentChapter="finale"
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
        onNavigate={onNavigate}
        onOpenMap={onOpenMap}
      />
    </section>
  );
}
