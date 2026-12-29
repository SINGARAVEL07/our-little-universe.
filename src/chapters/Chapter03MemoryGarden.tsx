import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Grid2X2,
  Heart,
  LayoutGrid,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import { PHOTO_COLLECTIONS, PHOTOS, VIDEOS } from '../data/photos';
import { PhotoFrame } from '../components/PhotoFrame';
import { BotanicalDivider } from '../components/Illustrations';
import { ChapterFooterNav } from '../components/ChapterFooterNav';
import type { ChapterId, PhotoCollectionId, PhotoItem } from '../types';

const PAGE_SIZE = 24; // Keeps rendering silky smooth even with 300+ photographs

interface Chapter03MemoryGardenProps {
  favoritePhotoIds: string[];
  onToggleFavorite: (id: string) => void;
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  onOpenMap: () => void;
  playSfx: (type: 'click' | 'sparkle') => void;
}

export function Chapter03MemoryGarden({
  favoritePhotoIds,
  onToggleFavorite,
  isCompleted,
  onMarkComplete,
  onNavigate,
  onOpenMap,
  playSfx,
}: Chapter03MemoryGardenProps) {
  const [activeCollection, setActiveCollection] = useState<
    PhotoCollectionId | 'favorites' | 'videos'
  >('all');
  const [layoutMode, setLayoutMode] = useState<'polaroid' | 'masonry'>('polaroid');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  // Public gallery photos (exclude hidden secret photo from default feed)
  const publicPhotos = useMemo(() => PHOTOS.filter((p) => !p.secret), []);

  const filteredPhotos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publicPhotos.filter((photo) => {
      const matchesCollection =
        activeCollection === 'all'
          ? true
          : activeCollection === 'favorites'
          ? favoritePhotoIds.includes(photo.id)
          : photo.category === activeCollection;
      if (!matchesCollection) return false;
      if (!q) return true;
      return (
        photo.title.toLowerCase().includes(q) ||
        photo.caption.toLowerCase().includes(q) ||
        photo.date.toLowerCase().includes(q) ||
        photo.story.toLowerCase().includes(q)
      );
    });
  }, [activeCollection, favoritePhotoIds, publicPhotos, searchQuery]);

  const displayedPhotos = filteredPhotos.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredPhotos.length - displayedPhotos.length);

  const activePhoto: PhotoItem | null =
    viewerIndex !== null && filteredPhotos[viewerIndex] ? filteredPhotos[viewerIndex] : null;

  // Keyboard navigation in full-screen viewer
  useEffect(() => {
    if (viewerIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewerIndex(null);
      if (e.key === 'ArrowRight') {
        setViewerIndex((i) => (i === null ? null : (i + 1) % filteredPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setViewerIndex((i) =>
          i === null ? null : (i - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filteredPhotos.length, viewerIndex]);

  const openRandomMemory = () => {
    if (filteredPhotos.length === 0) return;
    playSfx('sparkle');
    const idx = Math.floor(Math.random() * filteredPhotos.length);
    setViewerIndex(idx);
  };

  const getAspectClass = (photo: PhotoItem) => {
    if (photo.aspect === 'landscape') return 'aspect-[4/3]';
    if (photo.aspect === 'square') return 'aspect-square';
    return 'aspect-[4/5]';
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-sage-100/45 via-cream-100 to-blush-50/50 paper-texture pt-24 pb-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-sage-700 font-semibold">
            Chapter 03 · Scalable Scrapbook Gallery
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-ink mt-2">
            The Memory Garden
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-ink-soft mt-3">
            A growing archive designed to hold 100–300+ photographs, little captions, and the stories behind them.
          </p>
        </motion.div>

        {/* Controls toolbar */}
        <div className="rounded-3xl bg-white/85 border border-blush-200/70 shadow-paper p-4 sm:p-5 mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search titles, captions, or dates..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-cream-100 border border-blush-200/70 text-sm text-ink placeholder:text-ink-muted focus:border-blush-400 focus:outline-none"
              />
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setActiveCollection(activeCollection === 'videos' ? 'all' : 'videos');
                }}
                className={`inline-flex items-center gap-1.5 rounded-full text-xs font-semibold px-4 py-2 border shadow-sm transition-colors ${
                  activeCollection === 'videos'
                    ? 'bg-lavender-500 text-white border-lavender-500'
                    : 'bg-lavender-100 hover:bg-lavender-200 text-lavender-500 border-lavender-300/70'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                {activeCollection === 'videos' ? 'Back to Photos' : `Watch Videos (${VIDEOS.length})`}
              </button>

              <button
                type="button"
                onClick={openRandomMemory}
                className="inline-flex items-center gap-1.5 rounded-full bg-blush-500 hover:bg-blush-600 text-white text-xs font-semibold px-4 py-2 shadow-sm transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Random Memory
              </button>

              <div className="inline-flex rounded-full bg-cream-100 border border-blush-200/70 p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setLayoutMode('polaroid');
                  }}
                  aria-label="Polaroid layout"
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    layoutMode === 'polaroid'
                      ? 'bg-white text-rosewood-700 shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Grid2X2 className="w-3.5 h-3.5" />
                  Polaroid
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setLayoutMode('masonry');
                  }}
                  aria-label="Masonry layout"
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    layoutMode === 'masonry'
                      ? 'bg-white text-rosewood-700 shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Masonry
                </button>
              </div>
            </div>
          </div>

          {/* Collection filter chips */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {PHOTO_COLLECTIONS.map((col) => {
              const isActive = activeCollection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setActiveCollection(col.id);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all ${
                    isActive
                      ? 'bg-rosewood-700 text-white border-rosewood-700 shadow-sm'
                      : 'bg-cream-50 text-ink-soft border-blush-200/70 hover:bg-blush-50'
                  }`}
                >
                  {col.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setActiveCollection('favorites');
                setVisibleCount(PAGE_SIZE);
              }}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all ${
                activeCollection === 'favorites'
                  ? 'bg-blush-500 text-white border-blush-500 shadow-sm'
                  : 'bg-blush-50 text-rosewood-700 border-blush-200 hover:bg-blush-100'
              }`}
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              Favourites ({favoritePhotoIds.length})
            </button>
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setActiveCollection('videos');
              }}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all ${
                activeCollection === 'videos'
                  ? 'bg-lavender-500 text-white border-lavender-500 shadow-sm'
                  : 'bg-lavender-50 text-lavender-500 border-lavender-200 hover:bg-lavender-100'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Videos ({VIDEOS.length})
            </button>
          </div>
        </div>

        <BotanicalDivider className="mb-8" />

        {/* Video Reel View */}
        {activeCollection === 'videos' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEOS.map((vid, idx) => (
              <motion.div
                key={vid.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
                className="bg-white p-3 pb-4 rounded-sm shadow-polaroid"
              >
                <div className="rounded-sm overflow-hidden bg-night-900 aspect-[9/14]">
                  <video
                    src={vid.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 px-1 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-hand text-xl text-ink leading-tight">{vid.title}</p>
                    <p className="text-[11px] text-ink-muted">{vid.date}</p>
                  </div>
                  {vid.sizeLabel && (
                    <span className="text-[10px] font-semibold text-lavender-500 bg-lavender-50 px-2 py-0.5 rounded-full">
                      {vid.sizeLabel}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : displayedPhotos.length === 0 ? (
          <div className="rounded-3xl paper-card p-10 text-center max-w-md mx-auto">
            <Heart className="w-8 h-8 text-blush-300 mx-auto mb-3" />
            <h3 className="font-display text-xl text-ink">No memories here yet</h3>
            <p className="text-sm text-ink-soft mt-2">
              {activeCollection === 'favorites'
                ? 'Tap the little heart on any photograph to save it to your favourites!'
                : 'Try clearing your search or choosing another collection.'}
            </p>
          </div>
        ) : layoutMode === 'polaroid' ? (
          /* Polaroid Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {displayedPhotos.map((photo, idx) => {
              const isFav = favoritePhotoIds.includes(photo.id);
              const rotation = idx % 3 === 0 ? '-rotate-1' : idx % 3 === 1 ? 'rotate-1' : 'rotate-0';
              return (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4 }}
                  className={`group relative bg-white p-3 pb-5 rounded-sm shadow-polaroid transition-all duration-300 hover:rotate-0 hover:-translate-y-1.5 ${rotation}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setViewerIndex(idx);
                    }}
                    className="w-full text-left focus:outline-none"
                  >
                    <PhotoFrame photo={photo} aspectClass="aspect-[4/5]" showPlaceholderCaption={false} />
                    <div className="mt-3 px-1">
                      <p className="font-hand text-xl text-ink leading-tight truncate">
                        {photo.title}
                      </p>
                      <p className="text-[11px] text-ink-muted mt-0.5 truncate">{photo.date}</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      playSfx('sparkle');
                      onToggleFavorite(photo.id);
                    }}
                    aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
                    className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/90 shadow-sm flex items-center justify-center transition-transform hover:scale-110"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFav ? 'text-blush-500 fill-blush-500' : 'text-ink-muted'
                      }`}
                    />
                  </button>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Masonry Layout */
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {displayedPhotos.map((photo, idx) => {
              const isFav = favoritePhotoIds.includes(photo.id);
              return (
                <div
                  key={photo.id}
                  className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-white shadow-paper border border-blush-200/60"
                >
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setViewerIndex(idx);
                    }}
                    className="w-full text-left block"
                  >
                    <PhotoFrame
                      photo={photo}
                      aspectClass={getAspectClass(photo)}
                      showPlaceholderCaption={false}
                    />
                    <div className="p-3.5">
                      <p className="font-serif text-lg font-semibold text-ink leading-snug">
                        {photo.title}
                      </p>
                      <p className="text-xs text-ink-soft mt-1 line-clamp-2">{photo.caption}</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      playSfx('sparkle');
                      onToggleFavorite(photo.id);
                    }}
                    aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 shadow-sm flex items-center justify-center"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFav ? 'text-blush-500 fill-blush-500' : 'text-ink-muted'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Load more button for 100–300+ photo scalability */}
        {activeCollection !== 'videos' && remainingCount > 0 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="rounded-full bg-white hover:bg-blush-50 border border-blush-300 text-rosewood-700 font-semibold text-sm px-6 py-3 shadow-sm transition-colors"
            >
              Load {Math.min(PAGE_SIZE, remainingCount)} more memories ({remainingCount} remaining)
            </button>
          </div>
        )}

        {/* Manifest guide note */}
        <p className="mt-10 text-center text-xs text-ink-muted">
          {activeCollection === 'videos'
            ? `Showing all ${VIDEOS.length} motion memories from our little universe.`
            : `Showing ${displayedPhotos.length} of ${filteredPhotos.length} photos · ${VIDEOS.length} videos available in the Videos tab.`}
        </p>
      </div>

      {/* Full-Screen Scrapbook Photo Viewer */}
      <AnimatePresence>
        {activePhoto && viewerIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewerIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-night-900/72 backdrop-blur-sm"
          >
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-cream-50 paper-texture border border-blush-200 shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setViewerIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-white/92 border border-blush-200 text-ink hover:bg-blush-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image stage */}
              <div className="md:col-span-7 relative bg-cream-200/70 flex items-center justify-center p-4 sm:p-6 min-h-[280px]">
                <div className="w-full max-w-md bg-white p-2.5 sm:p-3 rounded-sm shadow-polaroid">
                  <PhotoFrame
                    photo={activePhoto}
                    aspectClass={getAspectClass(activePhoto)}
                    eager
                  />
                </div>

                {/* Prev / Next arrows */}
                <button
                  type="button"
                  onClick={() =>
                    setViewerIndex((viewerIndex - 1 + filteredPhotos.length) % filteredPhotos.length)
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-ink hover:bg-blush-100 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewerIndex((viewerIndex + 1) % filteredPhotos.length)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-ink hover:bg-blush-100 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Scrapbook details sidebar */}
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pr-8">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-rosewood-500">
                      {PHOTO_COLLECTIONS.find((c) => c.id === activePhoto.category)?.label ?? 'Memory'}
                    </span>
                    <span className="text-xs text-ink-muted">
                      {viewerIndex + 1} / {filteredPhotos.length}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl text-ink mt-2">
                    {activePhoto.title}
                  </h2>
                  <p className="text-xs font-semibold text-ink-muted mt-1">{activePhoto.date}</p>
                  <p className="text-sm font-medium text-rosewood-600 mt-3">{activePhoto.caption}</p>

                  <div className="mt-4 pt-4 border-t border-blush-200/70">
                    <p className="font-serif text-lg leading-relaxed text-ink-soft">
                      {activePhoto.story}
                    </p>
                  </div>

                  {activePhoto.personalNote && (
                    <div className="mt-5 rounded-2xl bg-blush-50/90 border border-blush-200/70 p-4">
                      <p className="font-hand text-2xl text-rosewood-600 leading-snug">
                        “{activePhoto.personalNote}”
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-blush-200/70 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('sparkle');
                      onToggleFavorite(activePhoto.id);
                    }}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border transition-colors ${
                      favoritePhotoIds.includes(activePhoto.id)
                        ? 'bg-blush-500 text-white border-blush-500'
                        : 'bg-white text-rosewood-700 border-blush-200 hover:bg-blush-50'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favoritePhotoIds.includes(activePhoto.id) ? 'fill-current' : ''
                      }`}
                    />
                    {favoritePhotoIds.includes(activePhoto.id) ? 'Saved in Favourites' : 'Save Favourite'}
                  </button>
                  <button
                    type="button"
                    onClick={openRandomMemory}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-rosewood-700"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    Surprise me
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ChapterFooterNav
        currentChapter="garden"
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
        onNavigate={onNavigate}
        onOpenMap={onOpenMap}
      />
    </section>
  );
}
