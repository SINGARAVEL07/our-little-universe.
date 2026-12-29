import { useCallback, useEffect, useRef, useState } from 'react';
import { MUSIC_CONFIG } from '../data/config';
import { playSfx } from '../utils/sound';

const AUDIO_PREF_KEY = 'our_little_universe_audio_v1';

interface AudioPrefs {
  sfxEnabled: boolean;
  muted: boolean;
  trackIndex: number;
}

function loadPrefs(): AudioPrefs {
  if (typeof window === 'undefined') {
    return { sfxEnabled: true, muted: false, trackIndex: 0 };
  }
  try {
    const raw = window.localStorage.getItem(AUDIO_PREF_KEY);
    if (!raw) return { sfxEnabled: true, muted: false, trackIndex: 0 };
    return { sfxEnabled: true, muted: false, trackIndex: 0, ...JSON.parse(raw) };
  } catch {
    return { sfxEnabled: true, muted: false, trackIndex: 0 };
  }
}

export function useAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [prefs, setPrefs] = useState<AudioPrefs>(loadPrefs);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackMissing, setTrackMissing] = useState(false);

  const currentTrack = MUSIC_CONFIG.tracks[prefs.trackIndex] ?? MUSIC_CONFIG.tracks[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(AUDIO_PREF_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs]);

  useEffect(() => {
    const el = new Audio();
    el.loop = true;
    el.preload = 'none';
    el.volume = prefs.muted ? 0 : 0.45;
    audioRef.current = el;

    const handleError = () => {
      setIsPlaying(false);
      setTrackMissing(true);
    };
    const handleCanPlay = () => {
      setTrackMissing(false);
    };
    el.addEventListener('error', handleError);
    el.addEventListener('canplay', handleCanPlay);

    return () => {
      el.pause();
      el.removeEventListener('error', handleError);
      el.removeEventListener('canplay', handleCanPlay);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = prefs.muted ? 0 : 0.45;
  }, [prefs.muted]);

  const togglePlay = useCallback(async () => {
    const el = audioRef.current;
    if (!el || !currentTrack) return;

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    try {
      if (el.getAttribute('data-src') !== currentTrack.src) {
        el.src = currentTrack.src;
        el.setAttribute('data-src', currentTrack.src);
      }
      setTrackMissing(false);
      await el.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setTrackMissing(true);
    }
  }, [currentTrack, isPlaying]);

  const toggleMute = useCallback(() => {
    setPrefs((prev) => ({ ...prev, muted: !prev.muted }));
  }, []);

  const toggleSfx = useCallback(() => {
    setPrefs((prev) => ({ ...prev, sfxEnabled: !prev.sfxEnabled }));
  }, []);

  const nextTrack = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      trackIndex: (prev.trackIndex + 1) % MUSIC_CONFIG.tracks.length,
    }));
    setTrackMissing(false);
    if (audioRef.current && isPlaying) {
      const next = MUSIC_CONFIG.tracks[(prefs.trackIndex + 1) % MUSIC_CONFIG.tracks.length];
      audioRef.current.src = next.src;
      audioRef.current.setAttribute('data-src', next.src);
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
        setTrackMissing(true);
      });
    }
  }, [isPlaying, prefs.trackIndex]);

  const sfx = useCallback(
    (type: Parameters<typeof playSfx>[0]) => {
      playSfx(type, prefs.sfxEnabled && !prefs.muted);
    },
    [prefs.muted, prefs.sfxEnabled]
  );

  return {
    currentTrack,
    isPlaying,
    muted: prefs.muted,
    sfxEnabled: prefs.sfxEnabled,
    trackMissing,
    togglePlay,
    toggleMute,
    toggleSfx,
    nextTrack,
    sfx,
  };
}
