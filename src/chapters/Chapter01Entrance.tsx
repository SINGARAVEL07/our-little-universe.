import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Compass, Heart, Sparkles } from 'lucide-react';
import { COUPLE_CONFIG } from '../data/config';
import { CloudSvg, FlowerCluster, StarSparkle } from '../components/Illustrations';

interface Chapter01EntranceProps {
  doorAlreadyOpened: boolean;
  onDoorOpen: () => void;
  onBegin: () => void;
  onOpenMap: () => void;
  onDiscoverSecretCue: () => void;
  playSfx: (type: 'door' | 'sparkle' | 'click') => void;
}

const STARS = [
  { top: '12%', left: '14%', delay: '0s', size: 'w-3 h-3' },
  { top: '18%', left: '78%', delay: '0.7s', size: 'w-3.5 h-3.5' },
  { top: '26%', left: '28%', delay: '1.3s', size: 'w-2.5 h-2.5' },
  { top: '15%', left: '54%', delay: '0.4s', size: 'w-2.5 h-2.5' },
  { top: '34%', left: '88%', delay: '1.8s', size: 'w-3 h-3' },
  { top: '29%', left: '8%', delay: '1.1s', size: 'w-2.5 h-2.5' },
  { top: '9%', left: '36%', delay: '2.2s', size: 'w-2 h-2' },
  { top: '22%', left: '66%', delay: '0.9s', size: 'w-2 h-2' },
];

export function Chapter01Entrance({
  doorAlreadyOpened,
  onDoorOpen,
  onBegin,
  onOpenMap,
  onDiscoverSecretCue,
  playSfx,
}: Chapter01EntranceProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isEntered, setIsEntered] = useState(doorAlreadyOpened);
  const [secretToast, setSecretToast] = useState(false);

  const handleOpenDoor = () => {
    if (isOpening || isEntered) return;
    playSfx('door');
    setIsOpening(true);
    window.setTimeout(() => {
      setIsEntered(true);
      onDoorOpen();
    }, 950);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-lavender-100 via-blush-50 to-cream-100 flex flex-col items-center justify-center px-4 pt-24 pb-20">
      {/* Floating dreamy clouds */}
      <CloudSvg className="absolute top-16 -left-10 w-44 sm:w-64 opacity-80 animate-drift pointer-events-none" />
      <CloudSvg className="absolute top-28 -right-12 w-48 sm:w-72 opacity-75 animate-float-slow pointer-events-none" />
      <CloudSvg className="hidden md:block absolute top-[44%] left-[4%] w-36 opacity-55 animate-float pointer-events-none" />

      {/* Twinkling stars */}
      {STARS.map((s, idx) => (
        <span
          key={idx}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          className="absolute text-butter-500/70 animate-twinkle pointer-events-none"
        >
          <StarSparkle className={s.size} />
        </span>
      ))}

      {/* Subtle hidden star Easter egg trigger */}
      <button
        type="button"
        onClick={() => {
          playSfx('sparkle');
          onDiscoverSecretCue();
          setSecretToast(true);
          window.setTimeout(() => setSecretToast(false), 3800);
        }}
        title="Something faint is twinkling..."
        aria-label="A faint twinkling star"
        className="absolute top-[19%] right-[16%] sm:right-[22%] z-20 p-2 rounded-full text-lavender-400/70 hover:text-butter-500 transition-transform hover:scale-125"
      >
        <Sparkles className="w-4 h-4 animate-pulse" />
      </button>

      <AnimatePresence>
        {secretToast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-full bg-night-800/92 text-cream-50 text-xs font-semibold px-4 py-2 shadow-lg border border-lavender-300/40 whitespace-nowrap"
          >
            ✨ Clue found: There is a hidden Secret Room on the map.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-xs uppercase tracking-[0.25em] text-rosewood-500 font-semibold mb-4"
        >
          Chapter 01 · The Entrance
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="font-serif italic text-3xl sm:text-5xl text-ink leading-[1.2] max-w-xl"
        >
          “{COUPLE_CONFIG.entranceQuote}”
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-display text-xl sm:text-2xl text-rosewood-700 mt-4"
        >
          {COUPLE_CONFIG.entranceWelcome}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/75 border border-blush-200 px-4 py-1.5 text-xs font-semibold text-ink-soft shadow-sm"
        >
          <Heart className="w-3.5 h-3.5 text-blush-500 fill-blush-300" />
          <span>Your adventure awaits. Estimated journey: {COUPLE_CONFIG.estimatedDuration}.</span>
        </motion.div>

        {/* Interactive Cottage Door / Welcome Reveal */}
        <div className="mt-10 w-full flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isEntered ? (
              <motion.div
                key="door-stage"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.55 }}
                className="flex flex-col items-center"
              >
                {/* Illustrated archway housing the door */}
                <button
                  type="button"
                  onClick={handleOpenDoor}
                  aria-label="Open the magical entrance door"
                  className="group relative w-52 h-68 sm:w-56 sm:h-72 rounded-t-[110px] rounded-b-2xl bg-gradient-to-b from-butter-100 via-blush-100 to-cream-200 p-3 shadow-paper border-4 border-white cursor-pointer focus:outline-none"
                  style={{ height: '268px' }}
                >
                  {/* Warm glowing portal behind the door */}
                  <div className="relative w-full h-full rounded-t-[96px] rounded-b-xl overflow-hidden bg-gradient-to-b from-butter-200 via-blush-100 to-white flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-butter-500 animate-pulse" />

                    {/* The wooden pastel door leaf that swings open */}
                    <motion.div
                      animate={
                        isOpening
                          ? { rotateY: -78, x: -4 }
                          : { rotateY: 0, x: 0 }
                      }
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center' }}
                      className="absolute inset-0 rounded-t-[96px] rounded-b-xl bg-gradient-to-b from-blush-400 to-rosewood-500 border-2 border-blush-200/60 shadow-inner flex flex-col items-center justify-center"
                    >
                      {/* Decorative arch molding */}
                      <div className="absolute inset-4 rounded-t-[78px] rounded-b-lg border border-white/35" />
                      {/* Little window pane */}
                      <div className="w-14 h-14 rounded-full bg-butter-100/90 border-4 border-white/80 shadow-inner flex items-center justify-center mb-6">
                        <Heart className="w-6 h-6 text-rosewood-500 fill-blush-300 group-hover:scale-110 transition-transform" />
                      </div>
                      {/* Door handle */}
                      <span className="absolute right-6 top-[56%] w-4 h-4 rounded-full bg-butter-200 border-2 border-butter-500/70 shadow-sm group-hover:scale-110 transition-transform" />
                      <span className="font-hand text-white text-xl tracking-wide drop-shadow-sm">
                        Tap to open
                      </span>
                    </motion.div>
                  </div>

                  {/* Doorstep flowers */}
                  <FlowerCluster className="absolute -bottom-5 -left-10 w-24 pointer-events-none" />
                  <FlowerCluster className="absolute -bottom-5 -right-10 w-24 scale-x-[-1] pointer-events-none" />
                </button>

                <p className="mt-8 text-xs text-ink-muted font-medium">
                  Click the door to step inside our world
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="welcome-card"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                className="w-full max-w-lg rounded-[30px] paper-card washi-tape p-7 sm:p-9 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blush-100 text-rosewood-500 mb-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-ink">
                  You made it inside, {COUPLE_CONFIG.herName}!
                </h2>
                <p className="text-sm sm:text-base text-ink-soft leading-relaxed mt-3">
                  Ahead of you are eight little destinations — our story, a garden of photographs,
                  questionable teasing, handwritten letters, mini-games, a secret room, and one
                  final promise. Take your time and explore every corner.
                </p>

                {/* Playful warning box */}
                <div className="mt-5 rounded-2xl bg-butter-100/80 border border-butter-300/70 px-4 py-3 text-xs sm:text-[13px] text-ink leading-relaxed">
                  <span className="font-bold uppercase tracking-wider text-butter-500 mr-1.5">
                    Official Notice:
                  </span>
                  {COUPLE_CONFIG.entranceWarning}
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('sparkle');
                      onBegin();
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blush-500 to-rosewood-500 hover:from-blush-600 hover:to-rosewood-700 text-white font-semibold px-7 py-3.5 shadow-soft transition-all hover:scale-[1.03]"
                  >
                    <span>{COUPLE_CONFIG.entranceButton}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      onOpenMap();
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white border border-blush-200 text-ink-soft hover:bg-blush-50 font-semibold px-5 py-3.5 transition-colors"
                  >
                    <Compass className="w-4 h-4" />
                    View Map
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Soft rolling meadow silhouette at bottom */}
      <svg
        viewBox="0 0 1440 160"
        className="absolute bottom-0 left-0 right-0 w-full h-24 sm:h-32 pointer-events-none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 96 C260 40 520 140 820 84 C1120 28 1280 96 1440 70 L1440 160 L0 160 Z"
          fill="#eaf1ec"
          fillOpacity="0.85"
        />
        <path
          d="M0 120 C320 75 680 155 1040 106 C1220 82 1350 112 1440 104 L1440 160 L0 160 Z"
          fill="#fdf8f3"
        />
      </svg>
    </section>
  );
}
