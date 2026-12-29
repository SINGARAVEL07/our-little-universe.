import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useProgress } from './hooks/useProgress';
import { useAudio } from './hooks/useAudio';
import { TourNavigation } from './components/TourNavigation';
import { UniverseMapModal } from './components/UniverseMapModal';
import { AudioControl } from './components/AudioControl';
import { Chapter01Entrance } from './chapters/Chapter01Entrance';
import { Chapter02Story } from './chapters/Chapter02Story';
import { Chapter03MemoryGarden } from './chapters/Chapter03MemoryGarden';
import { Chapter04Roasting } from './chapters/Chapter04Roasting';
import { Chapter05Letters } from './chapters/Chapter05Letters';
import { Chapter06Games } from './chapters/Chapter06Games';
import { Chapter07SecretRoom } from './chapters/Chapter07SecretRoom';
import { Chapter08Finale } from './chapters/Chapter08Finale';
import type { ChapterId } from './types';

export function App() {
  const {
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
  } = useProgress();

  const audio = useAudio();
  const [currentChapter, setCurrentChapter] = useState<ChapterId>('entrance');
  const [mapOpen, setMapOpen] = useState(false);

  const isDarkChapter = currentChapter === 'secret';

  const navigateTo = (id: ChapterId) => {
    setCurrentChapter(id);
    visitChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    visitChapter(currentChapter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Persistent storybook navigation header */}
      <TourNavigation
        currentChapter={currentChapter}
        progress={progress}
        onOpenMap={() => {
          audio.sfx('click');
          setMapOpen(true);
        }}
        onNavigate={(id) => {
          audio.sfx('click');
          navigateTo(id);
        }}
        dark={isDarkChapter}
      />

      {/* Chapter stage with gentle animated transitions */}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentChapter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
        >
          {currentChapter === 'entrance' && (
            <Chapter01Entrance
              doorAlreadyOpened={progress.doorOpened}
              onDoorOpen={markDoorOpened}
              onBegin={() => navigateTo('story')}
              onOpenMap={() => setMapOpen(true)}
              onDiscoverSecretCue={unlockSecretHint}
              playSfx={audio.sfx}
            />
          )}

          {currentChapter === 'story' && (
            <Chapter02Story
              isCompleted={progress.completedChapters.includes('story')}
              onMarkComplete={() => completeChapter('story')}
              onNavigate={navigateTo}
              onOpenMap={() => setMapOpen(true)}
              playSfx={audio.sfx}
            />
          )}

          {currentChapter === 'garden' && (
            <Chapter03MemoryGarden
              favoritePhotoIds={progress.favoritePhotoIds}
              onToggleFavorite={toggleFavoritePhoto}
              isCompleted={progress.completedChapters.includes('garden')}
              onMarkComplete={() => completeChapter('garden')}
              onNavigate={navigateTo}
              onOpenMap={() => setMapOpen(true)}
              playSfx={audio.sfx}
            />
          )}

          {currentChapter === 'roasting' && (
            <Chapter04Roasting
              isCompleted={progress.completedChapters.includes('roasting')}
              onMarkComplete={() => completeChapter('roasting')}
              onNavigate={navigateTo}
              onOpenMap={() => setMapOpen(true)}
              playSfx={audio.sfx}
            />
          )}

          {currentChapter === 'letters' && (
            <Chapter05Letters
              openedLetters={progress.openedLetters}
              onOpenLetter={markLetterOpened}
              isCompleted={progress.completedChapters.includes('letters')}
              onMarkComplete={() => completeChapter('letters')}
              onNavigate={navigateTo}
              onOpenMap={() => setMapOpen(true)}
              playSfx={audio.sfx}
            />
          )}

          {currentChapter === 'games' && (
            <Chapter06Games
              isCompleted={progress.completedChapters.includes('games')}
              onMarkComplete={() => completeChapter('games')}
              onNavigate={navigateTo}
              onOpenMap={() => setMapOpen(true)}
              playSfx={audio.sfx}
            />
          )}

          {currentChapter === 'secret' && (
            <Chapter07SecretRoom
              foundEggs={progress.foundEggs}
              onDiscoverEgg={discoverEgg}
              isCompleted={progress.completedChapters.includes('secret')}
              onMarkComplete={() => completeChapter('secret')}
              onNavigate={navigateTo}
              onOpenMap={() => setMapOpen(true)}
              playSfx={audio.sfx}
            />
          )}

          {currentChapter === 'finale' && (
            <Chapter08Finale
              bucketChecked={progress.bucketChecked}
              customBucketItems={progress.customBucketItems}
              onToggleBucketItem={toggleBucketItem}
              onAddBucketItem={addCustomBucketItem}
              isCompleted={progress.completedChapters.includes('finale')}
              onMarkComplete={() => completeChapter('finale')}
              onNavigate={navigateTo}
              onOpenMap={() => setMapOpen(true)}
              playSfx={audio.sfx}
            />
          )}
        </motion.main>
      </AnimatePresence>

      {/* Interactive Universe Map Modal */}
      <UniverseMapModal
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        currentChapter={currentChapter}
        progress={progress}
        onSelectChapter={(id) => {
          audio.sfx('click');
          navigateTo(id);
        }}
        onResetProgress={resetProgress}
      />

      {/* Optional background music & chime control */}
      <AudioControl
        currentTrack={audio.currentTrack}
        isPlaying={audio.isPlaying}
        muted={audio.muted}
        sfxEnabled={audio.sfxEnabled}
        trackMissing={audio.trackMissing}
        onTogglePlay={audio.togglePlay}
        onToggleMute={audio.toggleMute}
        onToggleSfx={audio.toggleSfx}
        onNextTrack={audio.nextTrack}
        dark={isDarkChapter}
      />
    </div>
  );
}

export default App;
