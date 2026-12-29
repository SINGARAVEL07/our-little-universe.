import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  Gamepad2,
  HelpCircle,
  MessageSquareQuote,
  RefreshCw,
  Scale,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  COUPLE_CONFIG,
  LIKELY_TO_QUESTIONS,
  QUIZ_QUESTIONS,
  RAPID_FIRE_QUESTIONS,
  THIS_OR_THAT_ITEMS,
  WHO_SAID_IT_ITEMS,
} from '../data/config';
import { PHOTOS } from '../data/photos';
import { PhotoFrame } from '../components/PhotoFrame';
import { ChapterFooterNav } from '../components/ChapterFooterNav';
import type { ChapterId } from '../types';

type GameTab = 'quiz' | 'rapid-fire' | 'who-said' | 'guess-memory' | 'this-that' | 'likely' | 'matching';

const GAME_TABS: { id: GameTab; label: string; icon: typeof Gamepad2 }[] = [
  { id: 'quiz', label: 'How Well Do You Know Us?', icon: HelpCircle },
  { id: 'rapid-fire', label: 'Rapid Fire', icon: Zap },
  { id: 'who-said', label: 'Who Said It?', icon: MessageSquareQuote },
  { id: 'guess-memory', label: 'Guess the Memory', icon: Camera },
  { id: 'this-that', label: 'This or That', icon: Sparkles },
  { id: 'likely', label: 'Who Is More Likely To?', icon: Scale },
  { id: 'matching', label: 'Memory Match', icon: Gamepad2 },
];

interface Chapter06GamesProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  onOpenMap: () => void;
  playSfx: (type: 'click' | 'success' | 'oops' | 'sparkle') => void;
}

export function Chapter06Games({
  isCompleted,
  onMarkComplete,
  onNavigate,
  onOpenMap,
  playSfx,
}: Chapter06GamesProps) {
  const [activeTab, setActiveTab] = useState<GameTab>('quiz');

  // --- Game 1: Quiz ---
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const handleQuizAnswer = (idx: number) => {
    if (quizChoice !== null) return;
    setQuizChoice(idx);
    if (idx === QUIZ_QUESTIONS[quizIdx].correctIndex) {
      setQuizScore((s) => s + 1);
      playSfx('success');
    } else {
      playSfx('oops');
    }
  };

  const nextQuizQuestion = () => {
    if (quizIdx + 1 >= QUIZ_QUESTIONS.length) {
      setQuizDone(true);
      playSfx('sparkle');
    } else {
      setQuizIdx((i) => i + 1);
      setQuizChoice(null);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setQuizChoice(null);
    setQuizScore(0);
    setQuizDone(false);
    playSfx('click');
  };

  // --- Game 1b: Rapid Fire ---
  const [rfIdx, setRfIdx] = useState(0);
  const [rfPick, setRfPick] = useState<number | null>(null);
  const [rfDone, setRfDone] = useState(false);

  // --- Game 2: Who Said It ---
  const [wsiIdx, setWsiIdx] = useState(0);
  const [wsiChoice, setWsiChoice] = useState<'her' | 'me' | null>(null);
  const [wsiScore, setWsiScore] = useState(0);

  const handleWsiGuess = (guess: 'her' | 'me') => {
    if (wsiChoice !== null) return;
    setWsiChoice(guess);
    if (guess === WHO_SAID_IT_ITEMS[wsiIdx].answer) {
      setWsiScore((s) => s + 1);
      playSfx('success');
    } else {
      playSfx('oops');
    }
  };

  // --- Game 3: Guess the Memory ---
  const guessablePhotos = useMemo(() => PHOTOS.filter((p) => !p.secret).slice(0, 6), []);
  const [gmIdx, setGmIdx] = useState(0);
  const [gmRevealed, setGmRevealed] = useState(false);
  const [gmChoice, setGmChoice] = useState<string | null>(null);
  const [gmScore, setGmScore] = useState(0);

  const gmTarget = guessablePhotos[gmIdx];
  const gmOptions = useMemo(() => {
    if (!gmTarget) return [];
    const others = guessablePhotos.filter((p) => p.id !== gmTarget.id).slice(0, 3);
    return [gmTarget, ...others].sort((a, b) => a.title.localeCompare(b.title));
  }, [gmTarget, guessablePhotos]);

  // --- Game 4: This or That ---
  const [totChoices, setTotChoices] = useState<Record<string, 'A' | 'B'>>({});

  // --- Game 5: Who Is More Likely To ---
  const [ltAnswers, setLtAnswers] = useState<Record<string, 'her' | 'me' | 'both'>>({});
  const ltScore = LIKELY_TO_QUESTIONS.filter((q) => ltAnswers[q.id] === q.likelyAnswer).length;

  // --- Game 6: Memory Matching ---
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const pairCount = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;
  const [deckSeed, setDeckSeed] = useState(1);

  const matchDeck = useMemo(() => {
    const base = PHOTOS.filter((p) => !p.secret).slice(0, pairCount);
    const doubled = [...base, ...base].map((photo, idx) => ({
      uid: `${photo.id}-${idx}-${deckSeed}`,
      photoId: photo.id,
      photo,
    }));
    // Deterministic-ish shuffle on seed change
    return doubled
      .map((item, i) => ({ item, sort: Math.sin(deckSeed * 97 + i * 31) }))
      .sort((a, b) => a.sort - b.sort)
      .map((x) => x.item);
  }, [deckSeed, pairCount]);

  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const resetMatching = (newDiff?: 'easy' | 'medium' | 'hard') => {
    if (newDiff) setDifficulty(newDiff);
    setFlippedUids([]);
    setMatchedIds([]);
    setMoves(0);
    setDeckSeed((s) => s + 1);
    playSfx('click');
  };

  const handleCardFlip = (uid: string, photoId: string) => {
    if (flippedUids.length === 2 || flippedUids.includes(uid) || matchedIds.includes(photoId)) {
      return;
    }
    playSfx('click');
    const next = [...flippedUids, uid];
    setFlippedUids(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const firstCard = matchDeck.find((c) => c.uid === next[0]);
      if (firstCard && firstCard.photoId === photoId) {
        playSfx('success');
        setMatchedIds((prev) => [...prev, photoId]);
        setFlippedUids([]);
      } else {
        window.setTimeout(() => setFlippedUids([]), 800);
      }
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-blush-50 via-cream-100 to-lavender-50/60 paper-texture pt-24 pb-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-blush-500 font-semibold">
            Chapter 06 · Interactive Arcade
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-ink mt-2">
            The Us Challenge
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-ink-soft mt-3">
            Six playful mini-games built around our jokes, chats, and favourite memories.
          </p>
        </motion.div>

        {/* Game selector tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {GAME_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playSfx('click');
                  setActiveTab(tab.id);
                }}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-rosewood-700 text-white border-rosewood-700 shadow-sm'
                    : 'bg-white/85 text-ink-soft border-blush-200 hover:bg-blush-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Game container */}
        <div className="rounded-[30px] paper-card p-6 sm:p-9 min-h-[380px]">
          {/* 1. Relationship Quiz */}
          {activeTab === 'quiz' && (
            <div>
              {!quizDone ? (
                <>
                  <div className="flex items-center justify-between text-xs font-semibold text-ink-muted mb-5">
                    <span>
                      Question {quizIdx + 1} of {QUIZ_QUESTIONS.length}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-blush-100 text-rosewood-700">
                      Score: {quizScore}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-ink mb-6">
                    {QUIZ_QUESTIONS[quizIdx].question}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {QUIZ_QUESTIONS[quizIdx].options.map((opt, idx) => {
                      const isPicked = quizChoice === idx;
                      const isCorrect = idx === QUIZ_QUESTIONS[quizIdx].correctIndex;
                      let style = 'bg-white border-blush-200 hover:border-blush-400 text-ink';
                      if (quizChoice !== null) {
                        if (isCorrect) style = 'bg-sage-100 border-sage-500 text-sage-700';
                        else if (isPicked) style = 'bg-blush-100 border-blush-500 text-rosewood-700';
                        else style = 'bg-cream-50 border-cream-200 text-ink-muted';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleQuizAnswer(idx)}
                          className={`text-left rounded-2xl border-2 px-5 py-4 text-sm font-semibold transition-all ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizChoice !== null && (
                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-cream-100 border border-blush-200/70 p-4">
                      <p className="text-sm text-ink">
                        {quizChoice === QUIZ_QUESTIONS[quizIdx].correctIndex
                          ? QUIZ_QUESTIONS[quizIdx].reactionCorrect
                          : QUIZ_QUESTIONS[quizIdx].reactionWrong}
                      </p>
                      <button
                        type="button"
                        onClick={nextQuizQuestion}
                        className="shrink-0 rounded-full bg-blush-500 hover:bg-blush-600 text-white text-xs font-semibold px-5 py-2.5"
                      >
                        {quizIdx + 1 >= QUIZ_QUESTIONS.length ? 'See Score' : 'Next Question →'}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-8">
                  <Trophy className="w-12 h-12 text-butter-500 mx-auto mb-3" />
                  <h2 className="font-display text-3xl text-ink">
                    You scored {quizScore} / {QUIZ_QUESTIONS.length}!
                  </h2>
                  <p className="text-ink-soft mt-2 max-w-md mx-auto">
                    {quizScore === QUIZ_QUESTIONS.length
                      ? 'Flawless victory! You officially know us better than anyone.'
                      : 'Honestly? Still my favourite teammate in the entire universe.'}
                  </p>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-rosewood-700 text-white text-sm font-semibold px-6 py-2.5"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Play Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 1b. Rapid Fire */}
          {activeTab === 'rapid-fire' && (
            <div className="max-w-2xl mx-auto text-center">
              {!rfDone ? (
                <>
                  <div className="flex items-center justify-between text-xs font-semibold text-rosewood-500 mb-4">
                    <span className="inline-flex items-center gap-1 uppercase tracking-widest">
                      <Zap className="w-3.5 h-3.5" />
                      Rapid Fire
                    </span>
                    <span>
                      {rfIdx + 1} / {RAPID_FIRE_QUESTIONS.length}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-blush-100 overflow-hidden mb-6">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-butter-300 via-blush-400 to-rosewood-500 transition-all duration-300"
                      style={{
                        width: `${((rfIdx + 1) / RAPID_FIRE_QUESTIONS.length) * 100}%`,
                      }}
                    />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-ink mb-6">
                    {RAPID_FIRE_QUESTIONS[rfIdx].question}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {RAPID_FIRE_QUESTIONS[rfIdx].options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          playSfx('sparkle');
                          setRfPick(idx);
                        }}
                        className={`rounded-2xl border-2 px-5 py-4 text-sm font-semibold transition-all ${
                          rfPick === idx
                            ? 'bg-rosewood-700 text-white border-rosewood-700 scale-[1.02]'
                            : 'bg-white border-blush-200 text-ink hover:bg-blush-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {rfPick !== null && (
                    <div className="mt-6 rounded-2xl bg-butter-100/80 border border-butter-300 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <p className="text-sm text-ink text-left">
                        {RAPID_FIRE_QUESTIONS[rfIdx].tutuNote}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('click');
                          if (rfIdx + 1 >= RAPID_FIRE_QUESTIONS.length) {
                            setRfDone(true);
                          } else {
                            setRfIdx((i) => i + 1);
                            setRfPick(null);
                          }
                        }}
                        className="shrink-0 rounded-full bg-blush-500 hover:bg-blush-600 text-white text-xs font-semibold px-5 py-2.5"
                      >
                        {rfIdx + 1 >= RAPID_FIRE_QUESTIONS.length ? 'Finish!' : 'Next →'}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="py-8">
                  <Zap className="w-11 h-11 text-butter-500 mx-auto mb-3" />
                  <h2 className="font-display text-3xl text-ink">
                    Rapid Fire Complete!
                  </h2>
                  <p className="text-ink-soft mt-2">
                    Speed, honesty, and 100% Bona & Tutu energy.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setRfIdx(0);
                      setRfPick(null);
                      setRfDone(false);
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-rosewood-700 text-white text-sm font-semibold px-6 py-2.5"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Play Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2. Who Said It? */}
          {activeTab === 'who-said' && (
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-lavender-500 mb-2">
                Quote {wsiIdx + 1} of {WHO_SAID_IT_ITEMS.length} · Score: {wsiScore}
              </p>
              <div className="rounded-3xl bg-lavender-50 border border-lavender-200 p-7 my-5">
                <p className="font-serif italic text-2xl sm:text-3xl text-ink">
                  “{WHO_SAID_IT_ITEMS[wsiIdx].quote}”
                </p>
                <p className="text-xs text-ink-muted mt-3">
                  Hint: {WHO_SAID_IT_ITEMS[wsiIdx].contextHint}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleWsiGuess('her')}
                  className="rounded-full px-6 py-2.5 bg-blush-500 hover:bg-blush-600 text-white font-semibold text-sm"
                >
                  {COUPLE_CONFIG.herName}
                </button>
                <button
                  type="button"
                  onClick={() => handleWsiGuess('me')}
                  className="rounded-full px-6 py-2.5 bg-lavender-500 hover:bg-lavender-400 text-white font-semibold text-sm"
                >
                  {COUPLE_CONFIG.yourName}
                </button>
              </div>
              {wsiChoice && (
                <div className="mt-5 rounded-2xl bg-cream-100 border border-blush-200 p-4 text-sm text-ink">
                  <p className="font-semibold mb-1">
                    {wsiChoice === WHO_SAID_IT_ITEMS[wsiIdx].answer
                      ? 'Correct!'
                      : 'Plot twist — wrong guess!'}
                  </p>
                  <p className="text-ink-soft">{WHO_SAID_IT_ITEMS[wsiIdx].explanation}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setWsiChoice(null);
                      setWsiIdx((i) => (i + 1) % WHO_SAID_IT_ITEMS.length);
                    }}
                    className="mt-3 text-xs font-bold text-rosewood-600 underline"
                  >
                    Next Quote →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 3. Guess the Memory */}
          {activeTab === 'guess-memory' && gmTarget && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-center">
              <div className="bg-white p-3 rounded-sm shadow-polaroid max-w-sm mx-auto w-full">
                <div className="overflow-hidden rounded-sm">
                  <PhotoFrame
                    photo={gmTarget}
                    aspectClass="aspect-square"
                    showPlaceholderCaption={false}
                    imgClassName={
                      gmRevealed ? 'scale-100 transition-transform duration-700' : 'scale-[2.3] blur-[2px]'
                    }
                  />
                </div>
                <p className="font-hand text-lg text-center text-ink-muted mt-2">
                  {gmRevealed ? gmTarget.title : 'Zoomed-in mystery clue...'}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-rosewood-500">
                  Memory {gmIdx + 1} of {guessablePhotos.length} · Score: {gmScore}
                </p>
                <h2 className="font-display text-2xl text-ink mt-1">
                  Which memory is this cropped from?
                </h2>
                <div className="mt-4 space-y-2.5">
                  {gmOptions.map((opt) => {
                    const picked = gmChoice === opt.id;
                    const correct = opt.id === gmTarget.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (gmRevealed) return;
                          setGmChoice(opt.id);
                          setGmRevealed(true);
                          if (correct) {
                            setGmScore((s) => s + 1);
                            playSfx('success');
                          } else {
                            playSfx('oops');
                          }
                        }}
                        className={`w-full text-left rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-colors ${
                          !gmRevealed
                            ? 'bg-white border-blush-200 hover:bg-blush-50'
                            : correct
                            ? 'bg-sage-100 border-sage-500 text-sage-700'
                            : picked
                            ? 'bg-blush-100 border-blush-500 text-rosewood-700'
                            : 'bg-cream-50 border-cream-200 text-ink-muted'
                        }`}
                      >
                        {opt.title}
                      </button>
                    );
                  })}
                </div>
                {gmRevealed && (
                  <button
                    type="button"
                    onClick={() => {
                      setGmRevealed(false);
                      setGmChoice(null);
                      setGmIdx((i) => (i + 1) % guessablePhotos.length);
                    }}
                    className="mt-4 rounded-full bg-rosewood-700 text-white text-xs font-semibold px-5 py-2.5"
                  >
                    Next Mystery Photo →
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 4. This or That */}
          {activeTab === 'this-that' && (
            <div className="space-y-4">
              <div className="text-center mb-4">
                <h2 className="font-display text-2xl sm:text-3xl text-ink">This or That?</h2>
                <p className="text-sm text-ink-soft mt-1">
                  Pick your vibe for our next little adventure.
                </p>
              </div>
              {THIS_OR_THAT_ITEMS.map((item) => {
                const picked = totChoices[item.id];
                return (
                  <div key={item.id} className="rounded-2xl bg-white border border-blush-200/70 p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('click');
                          setTotChoices((prev) => ({ ...prev, [item.id]: 'A' }));
                        }}
                        className={`rounded-xl py-3 px-4 text-sm font-semibold border-2 transition-all ${
                          picked === 'A'
                            ? 'bg-blush-500 text-white border-blush-500'
                            : 'bg-cream-50 text-ink border-blush-200 hover:bg-blush-50'
                        }`}
                      >
                        {item.optionA}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('click');
                          setTotChoices((prev) => ({ ...prev, [item.id]: 'B' }));
                        }}
                        className={`rounded-xl py-3 px-4 text-sm font-semibold border-2 transition-all ${
                          picked === 'B'
                            ? 'bg-lavender-500 text-white border-lavender-500'
                            : 'bg-cream-50 text-ink border-lavender-200 hover:bg-lavender-50'
                        }`}
                      >
                        {item.optionB}
                      </button>
                    </div>
                    {picked && (
                      <p className="mt-2.5 text-xs italic text-rosewood-600 text-center">
                        {item.myGuessNote}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 5. Who Is More Likely To (Scored) */}
          {activeTab === 'likely' && (
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <h2 className="font-display text-2xl text-ink">Scored Edition</h2>
                <span className="rounded-full bg-lavender-100 text-lavender-500 text-xs font-bold px-3 py-1">
                  Matches: {ltScore} / {LIKELY_TO_QUESTIONS.length}
                </span>
              </div>
              <div className="space-y-4">
                {LIKELY_TO_QUESTIONS.map((q) => {
                  const ans = ltAnswers[q.id];
                  return (
                    <div key={q.id} className="rounded-2xl bg-white border border-blush-200/70 p-4">
                      <p className="font-serif text-lg font-semibold text-ink">{q.prompt}</p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {(
                          [
                            { key: 'her', label: COUPLE_CONFIG.herName },
                            { key: 'me', label: COUPLE_CONFIG.yourName },
                            { key: 'both', label: 'Both of us' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => {
                              setLtAnswers((prev) => ({ ...prev, [q.id]: opt.key }));
                              playSfx(opt.key === q.likelyAnswer ? 'success' : 'oops');
                            }}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors ${
                              ans === opt.key
                                ? ans === q.likelyAnswer
                                  ? 'bg-sage-500 text-white border-sage-500'
                                  : 'bg-blush-500 text-white border-blush-500'
                                : 'bg-cream-50 text-ink-soft border-blush-200 hover:bg-blush-50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      {ans && (
                        <p className="text-xs text-ink-soft mt-2">{q.explanation}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6. Memory Matching Game */}
          {activeTab === 'matching' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="font-display text-2xl text-ink">Memory Match</h2>
                  <p className="text-xs text-ink-muted">
                    Pairs found: {matchedIds.length} / {pairCount} · Moves: {moves}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(['easy', 'medium', 'hard'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => resetMatching(lvl)}
                      className={`capitalize text-xs font-semibold px-3 py-1.5 rounded-full border ${
                        difficulty === lvl
                          ? 'bg-rosewood-700 text-white border-rosewood-700'
                          : 'bg-white text-ink-soft border-blush-200'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => resetMatching()}
                    className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-blush-100 text-rosewood-700"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Shuffle
                  </button>
                </div>
              </div>

              {matchedIds.length === pairCount && (
                <div className="mb-5 rounded-2xl bg-sage-100 border border-sage-300 p-4 flex items-center justify-center gap-2 text-sage-700 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  All {pairCount} memory pairs matched in {moves} moves!
                </div>
              )}

              <div
                className={`grid gap-3 ${
                  difficulty === 'easy'
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-3 sm:grid-cols-4'
                }`}
              >
                {matchDeck.map((card) => {
                  const isFaceUp =
                    flippedUids.includes(card.uid) || matchedIds.includes(card.photoId);
                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => handleCardFlip(card.uid, card.photoId)}
                      className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                        isFaceUp
                          ? 'border-blush-400 bg-white shadow-sm'
                          : 'border-blush-200 bg-gradient-to-br from-blush-200 via-lavender-100 to-cream-200 hover:scale-[1.03]'
                      }`}
                    >
                      {isFaceUp ? (
                        <PhotoFrame
                          photo={card.photo}
                          aspectClass="w-full h-full"
                          showPlaceholderCaption={false}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-rosewood-500/70" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <ChapterFooterNav
        currentChapter="games"
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
        onNavigate={onNavigate}
        onOpenMap={onOpenMap}
      />
    </section>
  );
}
