import { useState } from 'react';
import { Camera, Heart, Sparkles } from 'lucide-react';
import type { PhotoItem } from '../types';

const TONE_CLASSES: Record<NonNullable<PhotoItem['placeholderTone']>, string> = {
  blush: 'from-blush-100 via-blush-50 to-cream-100 text-rosewood-500 border-blush-200',
  lavender: 'from-lavender-100 via-lavender-50 to-cream-100 text-lavender-500 border-lavender-200',
  butter: 'from-butter-100 via-cream-50 to-blush-50 text-butter-500 border-butter-200',
  sage: 'from-sage-100 via-cream-50 to-lavender-50 text-sage-700 border-sage-300/60',
  cream: 'from-cream-200 via-cream-50 to-blush-50 text-ink-soft border-cream-300',
};

interface PhotoFrameProps {
  photo: PhotoItem;
  className?: string;
  aspectClass?: string;
  showPlaceholderCaption?: boolean;
  /** Optional crop focus class for mini-game reveals */
  imgClassName?: string;
  eager?: boolean;
}

/**
 * Reusable photo component that:
 * - Lazy-loads real photographs cleanly without awkward stretching
 * - Gracefully renders a charming pastel illustrated placeholder when the
 *   image file has not yet been placed inside /public/photos/
 */
export function PhotoFrame({
  photo,
  className = '',
  aspectClass = 'aspect-[4/5]',
  showPlaceholderCaption = true,
  imgClassName = '',
  eager = false,
}: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const toneClass = TONE_CLASSES[photo.placeholderTone ?? 'blush'];

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br border ${toneClass} ${aspectClass} flex flex-col items-center justify-center p-4 text-center select-none ${className}`}
      >
        <div className="absolute inset-3 border border-dashed border-current/25 rounded-md pointer-events-none" />
        <div className="absolute top-3 right-3 opacity-40">
          {photo.secret ? <Sparkles className="w-4 h-4" /> : <Heart className="w-3.5 h-3.5" />}
        </div>
        <div className="relative z-10 flex flex-col items-center gap-2 max-w-[85%]">
          <div className="w-11 h-11 rounded-full bg-white/70 flex items-center justify-center shadow-sm">
            <Camera className="w-5 h-5 opacity-80" />
          </div>
          <p className="font-hand text-xl leading-tight text-ink">
            {photo.title}
          </p>
          {showPlaceholderCaption && (
            <p className="text-[11px] font-medium text-ink-muted leading-snug">
              Drop image at <span className="font-mono text-[10px]">{photo.src.replace('./', 'public/')}</span>
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-cream-200 ${aspectClass} ${className}`}>
      {!loaded && (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${toneClass} animate-pulse`}
          aria-hidden="true"
        />
      )}
      <img
        src={photo.src}
        alt={photo.title}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${
          photo.aspect === 'portrait' ? 'object-[50%_22%]' : 'object-center'
        } transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
