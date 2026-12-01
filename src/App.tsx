import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingParticles } from './components/FloatingParticles';
import { LandingPage } from './components/LandingPage';
import { CelebrationScreen } from './components/CelebrationScreen';
import { StoryMomentCard } from './components/StoryMomentCard';
import { PhotoGalleryCard } from './components/PhotoGalleryCard';
import { LoveLetterCard } from './components/LoveLetterCard';
import { ReasonsSection } from './components/ReasonsSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { MusicPlayer } from './components/MusicPlayer';
import { TIMELINE_MOMENTS } from './data/memoriesData';
import { ChevronLeft, ChevronRight, RotateCcw, Heart } from 'lucide-react';
import type { Variants } from 'framer-motion';
import type { Screen } from './types';

interface ScreenMeta {
  id: Screen;
  title: string;
  icon: string;
}

const SCREENS: ScreenMeta[] = [
  { id: 'landing', title: 'Surprise', icon: '🎁' },
  { id: 'celebration', title: 'Cake', icon: '🎂' },
  { id: 'story-1', title: 'First Met', icon: '🌸' },
  { id: 'story-2', title: 'First Moment', icon: '🚉' },
  { id: 'story-3', title: 'Laughter', icon: '😂' },
  { id: 'photos', title: 'Album', icon: '📸' },
  { id: 'letter', title: 'Letter', icon: '💌' },
  { id: 'reasons', title: 'Reasons', icon: '❤️' },
  { id: 'final', title: 'Finale', icon: '🌙' },
];

const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 50 : -50,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -50 : 50,
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.25, ease: 'easeIn' },
  }),
};

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [direction, setDirection] = useState<number>(1);
  const [replayKey, setReplayKey] = useState<number>(0);

  const currentIndex = SCREENS.findIndex((s) => s.id === currentScreen);
  const currentMeta = SCREENS[currentIndex] || SCREENS[0];

  const goToNext = () => {
    if (currentIndex < SCREENS.length - 1) {
      setDirection(1);
      setCurrentScreen(SCREENS[currentIndex + 1].id);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentScreen(SCREENS[currentIndex - 1].id);
    }
  };

  const goToIndex = (index: number) => {
    if (index >= 0 && index < SCREENS.length && index !== currentIndex) {
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentScreen(SCREENS[index].id);
    }
  };

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    setDirection(-1);
    setCurrentScreen('landing');
  };

  // Keyboard navigation support (ArrowRight / ArrowLeft)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const isDarkFinal = currentScreen === 'final';

  return (
    <div
      key={replayKey}
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-romantic-cream-100 via-romantic-pink-50 to-romantic-lavender-100 selection:bg-rose-200"
    >
      {/* Ambient Gradient Background Glows */}
      {!isDarkFinal && (
        <>
          <div className="absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] max-w-[650px] max-h-[650px] rounded-full bg-gradient-to-br from-romantic-pink-200/55 to-romantic-rose/30 blur-3xl pointer-events-none transform -rotate-12" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full bg-gradient-to-tl from-romantic-lavender-200/60 to-romantic-pink-300/35 blur-3xl pointer-events-none" />
        </>
      )}

      {/* Floating Animated Hearts, Stars & Petals */}
      <FloatingParticles />

      {/* PHONE-ONLY CARD CONTAINER */}
      <div className="relative z-20 w-full sm:max-w-[410px] h-[100dvh] sm:h-[92vh] sm:max-h-[840px] sm:min-h-[620px] sm:rounded-[38px] sm:border-[7px] sm:border-white/95 shadow-[0_25px_80px_rgba(244,63,94,0.35)] sm:ring-1 sm:ring-romantic-pink-200/50 flex flex-col overflow-hidden bg-gradient-to-b from-white/95 via-romantic-pink-50/90 to-romantic-lavender-100/90 backdrop-blur-xl transition-colors duration-500">
        
        {/* TOP PHONE STATUS & STORY PROGRESS BARS */}
        <header
          className={`w-full pt-2 pb-1.5 px-3 flex flex-col gap-1 z-30 transition-colors duration-500 border-b select-none ${
            isDarkFinal
              ? 'bg-slate-950/85 border-white/10 text-white'
              : 'bg-white/85 border-romantic-pink-200/60 text-slate-800'
          }`}
        >
          {/* Top Notch Status Bar */}
          <div className="w-full flex items-center justify-between px-1">
            <span
              className={`text-[11px] font-bold tracking-tight ${
                isDarkFinal ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              ❤️ Alka & Ankit
            </span>

            {/* Dynamic Island pill */}
            <div
              className={`h-4 px-2.5 rounded-full flex items-center justify-center gap-1 shadow-inner text-[9px] font-medium tracking-wide ${
                isDarkFinal
                  ? 'bg-slate-900 border border-white/20 text-romantic-pink-300'
                  : 'bg-gradient-to-r from-romantic-pink-500 to-rose-500 text-white'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-200 animate-ping inline-block" />
              <span>👑 Birthday Queen</span>
            </div>

            {/* Header Audio Toggle */}
            <div className="scale-80 origin-right">
              <MusicPlayer
                className={
                  isDarkFinal
                    ? 'bg-white/15 border-white/20 text-white shadow-xs'
                    : 'bg-white/80 border-romantic-pink-200 text-slate-700 shadow-2xs'
                }
              />
            </div>
          </div>

          {/* 9-SEGMENT INSTAGRAM-STYLE STORY PROGRESS BARS */}
          <div className="flex items-center gap-1 w-full pt-0.5 px-0.5">
            {SCREENS.map((screen, idx) => {
              const isPast = idx < currentIndex;
              const isCurrent = idx === currentIndex;

              return (
                <button
                  key={screen.id}
                  onClick={() => goToIndex(idx)}
                  className="flex-1 h-1 rounded-full overflow-hidden bg-romantic-pink-200/50 relative cursor-pointer transition-all"
                  aria-label={`Jump to ${screen.title}`}
                  title={`${screen.title} ${screen.icon}`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isPast
                        ? 'w-full bg-rose-500'
                        : isCurrent
                        ? 'w-full bg-gradient-to-r from-romantic-pink-500 to-rose-500 shadow-sm shadow-pink-400'
                        : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Current Story Card Indicator Title */}
          <div className="w-full flex items-center justify-between text-[11px] px-1 font-medium pt-0.5">
            <span
              className={`flex items-center gap-1 ${
                isDarkFinal ? 'text-romantic-pink-300' : 'text-romantic-deepRose'
              }`}
            >
              <Heart className="w-3 h-3 fill-current inline text-rose-500" />
              <span className="font-semibold">
                Card {currentIndex + 1} of {SCREENS.length}: {currentMeta.title} {currentMeta.icon}
              </span>
            </span>

            <span
              className={`text-[10px] ${
                isDarkFinal ? 'text-slate-400' : 'text-slate-400'
              }`}
            >
              Tap Next 👉
            </span>
          </div>
        </header>

        {/* SCREEN VIEWPORT: 100% SINGLE-SCREEN CARD WITH SAFE INNER SCROLL */}
        <main
          className={`flex-1 min-h-0 relative w-full overflow-hidden flex flex-col justify-between ${
            isDarkFinal ? 'bg-slate-950 text-white' : ''
          }`}
        >
          <AnimatePresence mode="wait" custom={direction}>
            {/* Card 1: Welcome Surprise Box */}
            {currentScreen === 'landing' && (
              <motion.div
                key="landing"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <LandingPage onOpenSurprise={goToNext} />
              </motion.div>
            )}

            {/* Card 2: Birthday Cake & Wish */}
            {currentScreen === 'celebration' && (
              <motion.div
                key="celebration"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <CelebrationScreen onNavigateToMemories={goToNext} />
              </motion.div>
            )}

            {/* Card 3: Memory 1 - The Day We First Met (College Gate) */}
            {currentScreen === 'story-1' && (
              <motion.div
                key="story-1"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <StoryMomentCard
                  moment={TIMELINE_MOMENTS[0]}
                  part={1}
                  imageUrl="/photos/photo4.jpg"
                  onNext={goToNext}
                />
              </motion.div>
            )}

            {/* Card 4: Memory 2 - Our First Special Moment (Station Dropping) */}
            {currentScreen === 'story-2' && (
              <motion.div
                key="story-2"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <StoryMomentCard
                  moment={TIMELINE_MOMENTS[1]}
                  part={2}
                  imageUrl="/photos/photo2.jpg"
                  onNext={goToNext}
                />
              </motion.div>
            )}

            {/* Card 5: Memory 3 - A Day Full of Laughter (Endless Joy) */}
            {currentScreen === 'story-3' && (
              <motion.div
                key="story-3"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <StoryMomentCard
                  moment={TIMELINE_MOMENTS[2]}
                  part={3}
                  imageUrl="/photos/photo5.jpg"
                  onNext={goToNext}
                />
              </motion.div>
            )}

            {/* Card 6: Photo Memories Album (5 Real Photos) */}
            {currentScreen === 'photos' && (
              <motion.div
                key="photos"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <PhotoGalleryCard onNext={goToNext} />
              </motion.div>
            )}

            {/* Card 7: Love Letter From My Heart */}
            {currentScreen === 'letter' && (
              <motion.div
                key="letter"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <LoveLetterCard onNext={goToNext} />
              </motion.div>
            )}

            {/* Card 8: Reasons Why I Love You */}
            {currentScreen === 'reasons' && (
              <motion.div
                key="reasons"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <ReasonsSection onNavigateToFinalSurprise={goToNext} />
              </motion.div>
            )}

            {/* Card 9: The Final Surprise & Replay */}
            {currentScreen === 'final' && (
              <motion.div
                key="final"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full min-h-0 flex-1 flex flex-col justify-between overflow-hidden"
              >
                <FinalSurpriseSection onReplay={handleReplay} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* BOTTOM PHONE NAVIGATION BAR ("Tap tap krne pr next khule") */}
        <footer
          className={`w-full px-3 py-2 flex items-center justify-between gap-2 border-t z-30 transition-colors duration-500 backdrop-blur-md select-none ${
            isDarkFinal
              ? 'bg-slate-950/90 border-white/15'
              : 'bg-white/85 border-romantic-pink-200/60'
          }`}
        >
          {/* Previous Button */}
          <button
            onClick={goToPrev}
            disabled={currentIndex === 0}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-all active:scale-95 cursor-pointer disabled:opacity-25 disabled:pointer-events-none ${
              isDarkFinal
                ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                : 'bg-white/90 hover:bg-white text-slate-700 border border-romantic-pink-200 shadow-2xs'
            }`}
            aria-label="Previous Card"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          {/* Central Tap-to-Next Pill */}
          <button
            onClick={currentIndex === SCREENS.length - 1 ? handleReplay : goToNext}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-xs ${
              isDarkFinal
                ? 'bg-rose-500/30 hover:bg-rose-500/40 text-rose-200 border border-rose-500/40'
                : 'bg-romantic-pink-100 hover:bg-romantic-pink-200 text-romantic-deepRose border border-romantic-pink-300'
            }`}
          >
            <span>
              {currentIndex === SCREENS.length - 1
                ? 'Relive Story ↻'
                : 'Tap for Next 💖'}
            </span>
          </button>

          {/* Next Button */}
          <button
            onClick={currentIndex === SCREENS.length - 1 ? handleReplay : goToNext}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-romantic-pink-500 via-romantic-rose to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white shadow-md shadow-pink-400/30 flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
            aria-label={currentIndex === SCREENS.length - 1 ? 'Replay' : 'Next Card'}
          >
            <span>{currentIndex === SCREENS.length - 1 ? 'Replay' : 'Next'}</span>
            {currentIndex === SCREENS.length - 1 ? (
              <RotateCcw className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default App;
