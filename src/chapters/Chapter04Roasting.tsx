import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  Flame,
  Gavel,
  Heart,
  RefreshCw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  COMPLAINT_CARDS,
  COUPLE_CONFIG,
  GIRLFRIEND_REPORT_STATS,
  LIKELY_TO_QUESTIONS,
  PRETEND_HATE_ITEMS,
  TEASING_MESSAGES,
} from '../data/config';
import { ChapterFooterNav } from '../components/ChapterFooterNav';
import type { ChapterId } from '../types';

interface Chapter04RoastingProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  onOpenMap: () => void;
  playSfx: (type: 'click' | 'stamp' | 'sparkle' | 'oops') => void;
}

export function Chapter04Roasting({
  isCompleted,
  onMarkComplete,
  onNavigate,
  onOpenMap,
  playSfx,
}: Chapter04RoastingProps) {
  const [teaseIndex, setTeaseIndex] = useState(0);
  const [stampedCases, setStampedCases] = useState<Record<string, 'GUILTY' | 'DISMISSED'>>({});
  const [flippedHateIds, setFlippedHateIds] = useState<Record<string, boolean>>({});
  const [likelyVotes, setLikelyVotes] = useState<Record<string, 'her' | 'me' | 'both'>>({});
  const [reportGenerated, setReportGenerated] = useState(true);
  const [reportSeed, setReportSeed] = useState(0);

  const nextTease = () => {
    playSfx('stamp');
    let next = Math.floor(Math.random() * TEASING_MESSAGES.length);
    if (next === teaseIndex && TEASING_MESSAGES.length > 1) {
      next = (teaseIndex + 1) % TEASING_MESSAGES.length;
    }
    setTeaseIndex(next);
  };

  const stampCase = (id: string, verdict: 'GUILTY' | 'DISMISSED') => {
    playSfx('stamp');
    setStampedCases((prev) => ({ ...prev, [id]: verdict }));
  };

  const toggleHateCard = (id: string) => {
    playSfx('click');
    setFlippedHateIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const voteLikely = (id: string, choice: 'her' | 'me' | 'both') => {
    playSfx('click');
    setLikelyVotes((prev) => ({ ...prev, [id]: choice }));
  };

  const regenerateReport = () => {
    playSfx('sparkle');
    setReportGenerated(false);
    setReportSeed((s) => s + 1);
    window.setTimeout(() => setReportGenerated(true), 120);
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-butter-100/80 via-cream-100 to-blush-50/80 halftone-bg pt-24 pb-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rosewood-700 text-butter-100 text-[11px] uppercase tracking-[0.2em] font-bold px-4 py-1.5 shadow-sm">
            <Flame className="w-3.5 h-3.5 text-butter-300" />
            Chapter 04 · Classified Humour Zone
          </span>
          <h1 className="font-display text-3xl sm:text-5xl text-ink mt-4 leading-tight">
            An official investigation into why you're so annoying.
          </h1>
          <p className="text-sm sm:text-base text-ink-soft mt-3">
            Conducted with zero bias, questionable science, and an alarming amount of affection.
          </p>
        </motion.div>

        {/* 1. Random Teasing Generator */}
        <div className="rounded-[30px] bg-white border-2 border-butter-300 shadow-paper p-6 sm:p-9 text-center relative overflow-hidden">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-butter-500 mb-3">
            <Shuffle className="w-4 h-4" />
            Exhibit 01 · Random Teasing Generator
          </div>

          <div className="min-h-[110px] flex items-center justify-center px-2 my-3">
            <AnimatePresence mode="wait">
              <motion.p
                key={teaseIndex}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="font-serif text-2xl sm:text-3xl text-ink font-medium max-w-xl leading-snug"
              >
                “{TEASING_MESSAGES[teaseIndex]}”
              </motion.p>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={nextTease}
            className="inline-flex items-center gap-2 rounded-full bg-rosewood-700 hover:bg-rosewood-900 text-butter-100 font-semibold text-sm px-6 py-3 shadow-md transition-transform hover:scale-105 active:scale-95"
          >
            <RefreshCw className="w-4 h-4" />
            Generate Another Roast
          </button>
          <p className="text-[11px] text-ink-muted mt-3">
            Roast #{teaseIndex + 1} of {TEASING_MESSAGES.length}
          </p>
        </div>

        {/* 2. The Complaint Department */}
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <AlertTriangle className="w-5 h-5 text-blush-500" />
            <h2 className="font-display text-2xl sm:text-3xl text-ink">
              The Complaint Department
            </h2>
          </div>
          <p className="text-sm text-ink-soft mb-6">
            Review each very serious case file and stamp your verdict.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPLAINT_CARDS.map((card) => {
              const stamp = stampedCases[card.id];
              return (
                <div
                  key={card.id}
                  className="relative rounded-2xl bg-cream-50 border-2 border-dashed border-blush-300/80 p-5 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                      <span className="text-ink-muted">{card.caseNumber}</span>
                      <span className="px-2 py-0.5 rounded-full bg-butter-100 text-ink border border-butter-300/70">
                        {card.severity}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-ink mt-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-ink-soft leading-relaxed mt-2">
                      {card.evidence}
                    </p>
                    <p className="font-hand text-lg text-rosewood-600 mt-3">
                      Verdict: {card.verdict}
                    </p>
                  </div>

                  {stamp && (
                    <motion.span
                      initial={{ scale: 1.8, opacity: 0, rotate: -18 }}
                      animate={{ scale: 1, opacity: 0.9, rotate: -12 }}
                      className={`pointer-events-none absolute top-14 right-4 border-2 font-black tracking-widest text-xs px-2.5 py-1 rounded ${
                        stamp === 'GUILTY'
                          ? 'border-rosewood-500 text-rosewood-500 bg-white/80'
                          : 'border-sage-700 text-sage-700 bg-white/80'
                      }`}
                    >
                      {stamp}
                    </motion.span>
                  )}

                  <div className="mt-4 pt-3 border-t border-blush-200/70 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stampCase(card.id, 'GUILTY')}
                      className={`flex-1 text-xs font-bold py-2 rounded-xl border transition-colors ${
                        stamp === 'GUILTY'
                          ? 'bg-blush-500 text-white border-blush-500'
                          : 'bg-white text-rosewood-700 border-blush-200 hover:bg-blush-50'
                      }`}
                    >
                      Guilty!
                    </button>
                    <button
                      type="button"
                      onClick={() => stampCase(card.id, 'DISMISSED')}
                      className={`flex-1 text-xs font-bold py-2 rounded-xl border transition-colors ${
                        stamp === 'DISMISSED'
                          ? 'bg-sage-500 text-white border-sage-500'
                          : 'bg-white text-sage-700 border-sage-300 hover:bg-sage-100/60'
                      }`}
                    >
                      Dismiss Case
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Things You Do That I Pretend to Hate */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Heart className="w-5 h-5 text-blush-500" />
            <h2 className="font-display text-2xl sm:text-3xl text-ink">
              Things You Do That I Pretend to Hate
            </h2>
          </div>
          <p className="text-sm text-ink-soft mb-6">
            Tap any card to expose what I am <em>actually</em> thinking.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRETEND_HATE_ITEMS.map((item) => {
              const flipped = !!flippedHateIds[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleHateCard(item.id)}
                  className={`text-left rounded-2xl p-5 border-2 transition-all min-h-[140px] flex flex-col justify-between shadow-sm ${
                    flipped
                      ? 'bg-blush-50 border-blush-300'
                      : 'bg-white border-butter-200 hover:border-butter-300'
                  }`}
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted">
                      {flipped ? 'Truth Revealed' : 'What happens'}
                    </p>
                    <p className="font-serif text-xl font-semibold text-ink mt-1">
                      {flipped ? item.whatIActuallyThink : item.whatYouDo}
                    </p>
                    {!flipped && (
                      <p className="text-sm italic text-ink-soft mt-2">
                        Me pretending: {item.whatISay}
                      </p>
                    )}
                  </div>
                  <span className="mt-3 text-xs font-semibold text-rosewood-500">
                    {flipped ? 'Tap to hide confession' : 'Tap to reveal the truth →'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Who Is More Likely To? */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Gavel className="w-5 h-5 text-lavender-500" />
            <h2 className="font-display text-2xl sm:text-3xl text-ink">
              Who Is More Likely To?
            </h2>
          </div>
          <p className="text-sm text-ink-soft mb-6">
            Cast your totally honest vote and see the official verdict.
          </p>
          <div className="space-y-4">
            {LIKELY_TO_QUESTIONS.map((q) => {
              const vote = likelyVotes[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white border border-blush-200/80 p-5 shadow-sm"
                >
                  <p className="font-serif text-xl font-semibold text-ink">{q.prompt}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(
                      [
                        { key: 'her', label: COUPLE_CONFIG.herName },
                        { key: 'me', label: COUPLE_CONFIG.yourName },
                        { key: 'both', label: 'Definitely Both' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => voteLikely(q.id, opt.key)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors ${
                          vote === opt.key
                            ? 'bg-lavender-500 text-white border-lavender-500'
                            : 'bg-cream-50 text-ink-soft border-blush-200 hover:bg-lavender-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {vote && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 text-sm text-rosewood-600 bg-blush-50/80 rounded-xl px-3.5 py-2.5"
                    >
                      <span className="font-bold mr-1">Official verdict:</span>
                      {q.explanation}
                    </motion.p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. Official Girlfriend Report */}
        <div className="rounded-[30px] bg-white border-2 border-blush-200 shadow-paper p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-dashed border-blush-300">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-rosewood-500">
                <Award className="w-4 h-4" />
                Official Fictional Report Card
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-ink mt-1">
                Subject: {COUPLE_CONFIG.herName}
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                Disclaimer: 100% playful joke metrics. Peer-reviewed by {COUPLE_CONFIG.yourName}.
              </p>
            </div>
            <button
              type="button"
              onClick={regenerateReport}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-butter-100 hover:bg-butter-200 border border-butter-300 text-ink text-xs font-semibold px-4 py-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-butter-500" />
              Re-animate Report
            </button>
          </div>

          <div className="mt-6 space-y-5" key={reportSeed}>
            {GIRLFRIEND_REPORT_STATS.map((stat) => (
              <div key={stat.id}>
                <div className="flex items-center justify-between gap-2 text-sm font-semibold text-ink mb-1.5">
                  <span>{stat.label}</span>
                  <span className="text-rosewood-600">{stat.displayValue}</span>
                </div>
                <div className="h-3 rounded-full bg-cream-200 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: reportGenerated ? `${Math.min(100, stat.score)}%` : 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: stat.color }}
                  />
                </div>
                <p className="text-xs text-ink-muted mt-1">{stat.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl bg-blush-50 border border-blush-200/80 p-4 text-center">
            <p className="font-hand text-2xl text-rosewood-700">
              Final Recommendation: Keep forever. No refunds, no exchanges.
            </p>
          </div>
        </div>
      </div>

      <ChapterFooterNav
        currentChapter="roasting"
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
        onNavigate={onNavigate}
        onOpenMap={onOpenMap}
      />
    </section>
  );
}
