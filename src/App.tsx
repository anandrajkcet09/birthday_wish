import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingParticles } from './components/FloatingParticles';
import { LandingPage } from './components/LandingPage';
import { CelebrationScreen } from './components/CelebrationScreen';
import { MemoriesSection } from './components/MemoriesSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { ReasonsSection } from './components/ReasonsSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { MusicPlayer } from './components/MusicPlayer';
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
  { id: 'celebration', title: 'Celebration', icon: '🎂' },
  { id: 'memories', title: 'Memories', icon: '📸' },
  { id: 'letter', title: 'Letter', icon: '💌' },
  { id: 'reasons', title: 'Reasons', icon: '❤️' },
  { id: 'final', title: 'Finale', icon: '🌙' },
];

const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 60 : -60,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -60 : 60,
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.3, ease: 'easeIn' },
  }),
};

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [direction, setDirection] = useState<number>(1);
  const [replayKey, setReplayKey] = useState<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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

  // Scroll to top whenever screen changes
  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen]);

  // Keyboard navigation support (ArrowRight / ArrowLeft / Space)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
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
      {/* Ambient Gradient Background Glows for Desktop */}
      {!isDarkFinal && (
        <>
          <div className="absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] max-w-[650px] max-h-[650px] rounded-full bg-gradient-to-br from-romantic-pink-200/55 to-romantic-rose/30 blur-3xl pointer-events-none transform -rotate-12" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full bg-gradient-to-tl from-romantic-lavender-200/60 to-romantic-pink-300/35 blur-3xl pointer-events-none" />
          <div className="absolute top-[35%] right-[10%] w-[35vw] h-[35vw] max-w-[400px] max-h-[400px] rounded-full bg-romantic-cream-300/40 blur-3xl pointer-events-none" />
        </>
      )}

      {/* Floating Animated Hearts, Stars & Petals */}
      <FloatingParticles />

      {/* PHONE-SIZED CARD FRAME CONTAINER */}
      <div className="relative z-20 w-full sm:max-w-[420px] h-[100dvh] sm:h-[88vh] sm:max-h-[850px] sm:min-h-[650px] sm:rounded-[42px] sm:border-[7px] sm:border-white/90 shadow-[0_25px_80px_rgba(244,63,94,0.35)] sm:ring-1 sm:ring-romantic-pink-200/50 flex flex-col overflow-hidden bg-gradient-to-b from-white/95 via-romantic-pink-50/90 to-romantic-lavender-100/90 backdrop-blur-xl transition-colors duration-700">
        
        {/* TOP PHONE STATUS & STORY HEADER */}
        <header
          className={`w-full pt-2 pb-1.5 px-3 flex flex-col gap-1.5 z-30 transition-colors duration-500 border-b ${
            isDarkFinal
              ? 'bg-slate-950/80 border-white/10 text-white'
              : 'bg-white/80 border-romantic-pink-200/50 text-slate-800'
          }`}
        >
          {/* Simulated Dynamic Island / Notch */}
          <div className="w-full flex items-center justify-between px-1">
            <span
              className={`text-[11px] font-semibold tracking-tight ${
                isDarkFinal ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              ❤️ Alka & Ankit
            </span>

            {/* Dynamic Island pill */}
            <div
              className={`h-4.5 px-3 rounded-full flex items-center justify-center gap-1.5 shadow-inner text-[10px] font-medium tracking-wide ${
                isDarkFinal
                  ? 'bg-slate-900 border border-white/20 text-romantic-pink-300'
                  : 'bg-slate-900 text-white'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping inline-block" />
              <span>For My Favourite Person</span>
            </div>

            {/* Header Audio Toggle */}
            <div className="scale-85 origin-right">
              <MusicPlayer
                className={
                  isDarkFinal
                    ? 'bg-white/15 border-white/20 text-white shadow-xs'
                    : 'bg-white/80 border-romantic-pink-200 text-slate-700 shadow-2xs'
                }
              />
            </div>
          </div>

          {/* 6-SEGMENT STORY PROGRESS BARS (Tap to Navigate) */}
          <div className="flex items-center gap-1.5 w-full pt-1 px-0.5">
            {SCREENS.map((screen, idx) => {
              const isPast = idx < currentIndex;
              const isCurrent = idx === currentIndex;

              return (
                <button
                  key={screen.id}
                  onClick={() => goToIndex(idx)}
                  className="flex-1 h-1.5 rounded-full overflow-hidden bg-romantic-pink-200/50 relative cursor-pointer group transition-all"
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
          <div className="w-full flex items-center justify-between text-[11px] px-1 font-medium">
            <span
              className={`flex items-center gap-1 ${
                isDarkFinal ? 'text-romantic-pink-300' : 'text-romantic-deepRose'
              }`}
            >
              <Heart className="w-3 h-3 fill-current inline" />
              <span className="font-semibold">
                Card {currentIndex + 1} of 6: {currentMeta.title} {currentMeta.icon}
              </span>
            </span>

            <span
              className={`text-[10px] ${
                isDarkFinal ? 'text-slate-400' : 'text-slate-400'
              }`}
            >
              Tap card or Next 👉
            </span>
          </div>
        </header>

        {/* SCREEN SCROLLABLE VIEWPORT */}
        <main
          ref={scrollContainerRef}
          className={`flex-1 overflow-y-auto no-scrollbar scroll-smooth relative w-full flex flex-col ${
            isDarkFinal ? 'bg-slate-950 text-white' : ''
          }`}
        >
          <AnimatePresence mode="wait" custom={direction}>
            {currentScreen === 'landing' && (
              <motion.div
                key="landing"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex-1 flex flex-col"
              >
                <LandingPage onOpenSurprise={goToNext} />
              </motion.div>
            )}

            {currentScreen === 'celebration' && (
              <motion.div
                key="celebration"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex-1 flex flex-col"
              >
                <CelebrationScreen
                  onNavigateToMemories={goToNext}
                  onBackToLanding={goToPrev}
                />
              </motion.div>
            )}

            {currentScreen === 'memories' && (
              <motion.div
                key="memories"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex-1 flex flex-col"
              >
                <MemoriesSection
                  onNavigateToLetter={goToNext}
                  onBackToCelebration={goToPrev}
                />
              </motion.div>
            )}

            {currentScreen === 'letter' && (
              <motion.div
                key="letter"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex-1 flex flex-col"
              >
                <LoveLetterSection
                  onNavigateToReasons={goToNext}
                  onBackToMemories={goToPrev}
                />
              </motion.div>
            )}

            {currentScreen === 'reasons' && (
              <motion.div
                key="reasons"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex-1 flex flex-col"
              >
                <ReasonsSection
                  onNavigateToFinalSurprise={goToNext}
                  onBackToLetter={goToPrev}
                />
              </motion.div>
            )}

            {currentScreen === 'final' && (
              <motion.div
                key="final"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex-1 flex flex-col"
              >
                <FinalSurpriseSection
                  onReplay={handleReplay}
                  onBackToReasons={goToPrev}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* BOTTOM PHONE NAVIGATION BAR ("Tap tap krne pr next khule") */}
        <footer
          className={`w-full px-3 py-2.5 flex items-center justify-between gap-2 border-t z-30 transition-colors duration-500 backdrop-blur-md ${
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
