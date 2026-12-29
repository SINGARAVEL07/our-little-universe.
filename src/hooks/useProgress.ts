import { useCallback, useEffect, useState } from 'react';
import type { BucketListItem, ChapterId, ProgressState } from '../types';

const STORAGE_KEY = 'our_little_universe_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  visitedChapters: ['entrance'],
  completedChapters: [],
  foundEggs: [],
  unlockedSecretHint: false,
  favoritePhotoIds: [],
  openedLetters: [],
  bucketChecked: [],
  customBucketItems: [],
  lastChapter: 'entrance',
  doorOpened: false,
};

function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      visitedChapters: Array.isArray(parsed.visitedChapters)
        ? parsed.visitedChapters
        : DEFAULT_PROGRESS.visitedChapters,
      completedChapters: Array.isArray(parsed.completedChapters)
        ? parsed.completedChapters
        : [],
      foundEggs: Array.isArray(parsed.foundEggs) ? parsed.foundEggs : [],
      favoritePhotoIds: Array.isArray(parsed.favoritePhotoIds)
        ? parsed.favoritePhotoIds
        : [],
      openedLetters: Array.isArray(parsed.openedLetters) ? parsed.openedLetters : [],
      bucketChecked: Array.isArray(parsed.bucketChecked) ? parsed.bucketChecked : [],
      customBucketItems: Array.isArray(parsed.customBucketItems)
        ? parsed.customBucketItems
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [progress]);

  const visitChapter = useCallback((chapter: ChapterId) => {
    setProgress((prev) => ({
      ...prev,
      lastChapter: chapter,
      visitedChapters: prev.visitedChapters.includes(chapter)
        ? prev.visitedChapters
        : [...prev.visitedChapters, chapter],
    }));
  }, []);

  const completeChapter = useCallback((chapter: ChapterId) => {
    setProgress((prev) => ({
      ...prev,
      completedChapters: prev.completedChapters.includes(chapter)
        ? prev.completedChapters
        : [...prev.completedChapters, chapter],
    }));
  }, []);

  const markDoorOpened = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      doorOpened: true,
      completedChapters: prev.completedChapters.includes('entrance')
        ? prev.completedChapters
        : [...prev.completedChapters, 'entrance'],
    }));
  }, []);

  const discoverEgg = useCallback((eggId: string) => {
    setProgress((prev) => ({
      ...prev,
      unlockedSecretHint: true,
      foundEggs: prev.foundEggs.includes(eggId) ? prev.foundEggs : [...prev.foundEggs, eggId],
    }));
  }, []);

  const unlockSecretHint = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      unlockedSecretHint: true,
    }));
  }, []);

  const toggleFavoritePhoto = useCallback((photoId: string) => {
    setProgress((prev) => ({
      ...prev,
      favoritePhotoIds: prev.favoritePhotoIds.includes(photoId)
        ? prev.favoritePhotoIds.filter((id) => id !== photoId)
        : [...prev.favoritePhotoIds, photoId],
    }));
  }, []);

  const markLetterOpened = useCallback((letterId: string) => {
    setProgress((prev) => ({
      ...prev,
      openedLetters: prev.openedLetters.includes(letterId)
        ? prev.openedLetters
        : [...prev.openedLetters, letterId],
    }));
  }, []);

  const toggleBucketItem = useCallback((itemId: string) => {
    setProgress((prev) => ({
      ...prev,
      bucketChecked: prev.bucketChecked.includes(itemId)
        ? prev.bucketChecked.filter((id) => id !== itemId)
        : [...prev.bucketChecked, itemId],
    }));
  }, []);

  const addCustomBucketItem = useCallback((item: BucketListItem) => {
    setProgress((prev) => ({
      ...prev,
      customBucketItems: [...prev.customBucketItems, item],
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return {
    progress,
    visitChapter,
    completeChapter,
    markDoorOpened,
    discoverEgg,
    unlockSecretHint,
    toggleFavoritePhoto,
    markLetterOpened,
    toggleBucketItem,
    addCustomBucketItem,
    resetProgress,
  };
}
