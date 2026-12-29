import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, SkipForward, Sparkles, Volume2, VolumeX } from 'lucide-react';
import type { MusicTrack } from '../types';

interface AudioControlProps {
  currentTrack: MusicTrack;
  isPlaying: boolean;
  muted: boolean;
  sfxEnabled: boolean;
  trackMissing: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onToggleSfx: () => void;
  onNextTrack: () => void;
  dark?: boolean;
}

export function AudioControl({
  currentTrack,
  isPlaying,
  muted,
  sfxEnabled,
  trackMissing,
  onTogglePlay,
  onToggleMute,
  onToggleSfx,
  onNextTrack,
  dark = false,
}: AudioControlProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={`w-64 rounded-2xl p-4 shadow-paper border backdrop-blur-md ${
              dark
                ? 'bg-night-800/95 border-lavender-400/25 text-cream-50'
                : 'bg-cream-50/95 border-blush-200/80 text-ink'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest opacity-60 font-semibold">
                  Soundtrack
                </p>
                <p className="font-serif text-base font-semibold truncate">{currentTrack.title}</p>
                <p className="text-xs opacity-70 truncate">{currentTrack.artist}</p>
              </div>
              <button
                type="button"
                onClick={onNextTrack}
                className="p-1.5 rounded-full hover:bg-blush-100/60 transition-colors"
                aria-label="Next music track"
                title="Next track"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            {trackMissing && (
              <p className="text-[11px] rounded-lg px-2.5 py-2 mb-3 bg-blush-100/70 text-rosewood-700 leading-snug">
                No MP3 found yet. Add audio to <span className="font-mono">public/music/</span> to enable music — UI chimes still work!
              </p>
            )}

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onTogglePlay}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 bg-blush-500 hover:bg-blush-600 text-white text-xs font-semibold transition-colors"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Play Music'}
              </button>
              <button
                type="button"
                onClick={onToggleMute}
                className={`p-2 rounded-xl border transition-colors ${
                  dark
                    ? 'border-lavender-400/30 hover:bg-night-700'
                    : 'border-blush-200 hover:bg-blush-100/60'
                }`}
                aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                title={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleSfx}
              className={`mt-2.5 w-full flex items-center justify-between text-xs px-2.5 py-1.5 rounded-lg transition-colors ${
                dark ? 'hover:bg-night-700' : 'hover:bg-cream-200/70'
              }`}
            >
              <span className="flex items-center gap-1.5 opacity-80">
                <Sparkles className="w-3.5 h-3.5" />
                Gentle interaction chimes
              </span>
              <span className={`font-semibold ${sfxEnabled ? 'text-blush-500' : 'opacity-40'}`}>
                {sfxEnabled ? 'On' : 'Off'}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-label="Toggle music controls"
        className={`flex items-center gap-2 rounded-full px-3.5 py-2.5 shadow-paper border backdrop-blur-md transition-all hover:scale-105 ${
          dark
            ? 'bg-night-800/90 border-lavender-400/30 text-cream-50'
            : 'bg-cream-50/92 border-blush-200/90 text-ink'
        }`}
      >
        <Music2 className={`w-4 h-4 ${isPlaying ? 'text-blush-400 animate-pulse' : 'text-blush-500'}`} />
        <span className="hidden sm:inline text-xs font-semibold">
          {isPlaying ? 'Playing' : 'Music'}
        </span>
      </button>
    </div>
  );
}
