/**
 * Gentle, optional Web Audio API chimes for tactile UI delight.
 * Never autoplays without a user interaction, respects mute state,
 * and silently degrades if AudioContext is unavailable.
 */

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

type ToneType = 'click' | 'sparkle' | 'envelope' | 'door' | 'success' | 'oops' | 'stamp';

export function playSfx(type: ToneType, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (
    freq: number,
    startOffset: number,
    duration: number,
    gainPeak: number,
    wave: OscillatorType = 'sine'
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  try {
    switch (type) {
      case 'click':
        playNote(520, 0, 0.08, 0.035, 'sine');
        break;
      case 'sparkle':
        playNote(659.25, 0, 0.28, 0.04, 'sine');
        playNote(880, 0.07, 0.32, 0.035, 'sine');
        playNote(1174.66, 0.14, 0.42, 0.03, 'triangle');
        break;
      case 'envelope':
        playNote(392, 0, 0.2, 0.035, 'triangle');
        playNote(493.88, 0.08, 0.28, 0.035, 'sine');
        playNote(587.33, 0.16, 0.38, 0.03, 'sine');
        break;
      case 'door':
        playNote(261.63, 0, 0.4, 0.045, 'triangle');
        playNote(329.63, 0.12, 0.45, 0.04, 'sine');
        playNote(392, 0.24, 0.55, 0.04, 'sine');
        playNote(523.25, 0.38, 0.75, 0.038, 'sine');
        break;
      case 'success':
        playNote(523.25, 0, 0.16, 0.04, 'sine');
        playNote(659.25, 0.09, 0.22, 0.04, 'sine');
        playNote(783.99, 0.18, 0.34, 0.04, 'sine');
        break;
      case 'oops':
        playNote(293.66, 0, 0.18, 0.035, 'triangle');
        playNote(246.94, 0.1, 0.25, 0.03, 'triangle');
        break;
      case 'stamp':
        playNote(150, 0, 0.12, 0.06, 'triangle');
        playNote(95, 0.03, 0.14, 0.04, 'sine');
        break;
    }
  } catch {
    // Ignore audio errors safely
  }
}
