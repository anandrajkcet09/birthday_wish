// Updated ReasonsSection: deck-only view, responsive with scroll
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlipCard } from './FlipCard';
import { REASONS_DATA } from '../data/reasonsData';
import { soundController } from '../utils/audio';
import confetti from 'canvas-confetti';
import {
  Heart,
  ArrowRight,
  Gift,
} from 'lucide-react';

interface ReasonsSectionProps {
  onNavigateToFinalSurprise: () => void;
  onBackToLetter?: () => void;
}

export const ReasonsSection: React.FC<ReasonsSectionProps> = ({
  onNavigateToFinalSurprise,
}) => {
  // Active deck index (0‑7)
  const [activeReasonIndex, setActiveReasonIndex] = useState(0);
  // Track which cards have been flipped at least once
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  // Track discovered cards for progress indicator
  const [discoveredCards, setDiscoveredCards] = useState<Set<number>>(new Set([1]));
  const [hasCelebratedAll, setHasCelebratedAll] = useState(false);

  const totalCards = REASONS_DATA.length;
  const currentCard = REASONS_DATA[activeReasonIndex];
  const isCurrentFlipped = flippedCards.has(currentCard.id);

  // Toggle flip state for a card
  const handleToggleCard = (id: number) => {
    soundController.playChime();
    setFlippedCards((prev) => {
      const next = new Set(prev);
      const isNowFlipped = !next.has(id);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      // No auto-advance; user will tap again to go next
      return next;
    });
    setDiscoveredCards((prev) => new Set(prev).add(id));
  };

  // Handle tap on card: flip if front, go next if back
  const handleCardTap = () => {
    if (isCurrentFlipped) {
      // advance to next card
      handleNextReason();
    } else {
      handleToggleCard(currentCard.id);
    }
  };

  const handleNextReason = () => {
    soundController.playChime();
    if (activeReasonIndex < totalCards - 1) {
      const nextIdx = activeReasonIndex + 1;
      setActiveReasonIndex(nextIdx);
      // Ensure next card starts unflipped
      setFlippedCards((prev) => {
        const next = new Set(prev);
        next.delete(REASONS_DATA[nextIdx].id);
        return next;
      });
      setDiscoveredCards((prev) => new Set(prev).add(REASONS_DATA[nextIdx].id));
    }
  };


  const handleSelectReason = (index: number) => {
    soundController.playChime();
    setActiveReasonIndex(index);
    setDiscoveredCards((prev) => new Set(prev).add(REASONS_DATA[index].id));
  };

  // Celebration when all cards discovered
  const allDiscovered = discoveredCards.size === totalCards;
  useEffect(() => {
    if (allDiscovered && !hasCelebratedAll) {
      setHasCelebratedAll(true);
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.65 },
          colors: ['#f43f71', '#fb7193', '#c084fc', '#ffd166'],
          disableForReducedMotion: true,
        });
      } catch {}
    }
  }, [allDiscovered, hasCelebratedAll]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 px-1 text-center select-none overflow-y-auto"
    >
      {/* Header Container */}
      <div className="w-full h-full glass-card rounded-3xl p-3.5 sm:p-5 shadow-lg relative overflow-hidden flex flex-col justify-between items-center border border-white/85">
        {/* Ambient radiance */}
        <div className="absolute top-0 right-10 w-64 h-64 bg-romantic-pink-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-romantic-lavender-200/40 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center max-w-xl mx-auto mb-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-romantic-pink-100/90 border border-romantic-pink-200 text-romantic-deepRose text-xs font-medium shadow-2xs mb-1.5">
            <Heart className="w-3.5 h-3.5 text-romantic-pink-500 fill-romantic-pink-400" />
            <span>8 Reasons You're My Favourite</span>
          </div>
          <h2 className="font-romantic text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight mb-1 text-glow">
            Reasons Why I Love You ❤️
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Tap the card to reveal why you mean the world to me ✨
          </p>
        </motion.div>

        {/* Progress Indicator */}
        <span className="text-[11px] font-semibold text-romantic-deepRose bg-romantic-pink-50 px-2.5 py-0.5 rounded-full border border-romantic-pink-200">
          {discoveredCards.size}/8 Discovered ❤️
        </span>

        {/* Deck View – always shown */}
        <div className="w-full flex flex-col items-center">
          {/* Dots selector */}
          <div className="flex items-center gap-1.5 mb-3">
            {REASONS_DATA.map((reason, idx) => (
              <button
                key={reason.id}
                onClick={() => handleSelectReason(idx)}
                className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center cursor-pointer transition-all ${
                  activeReasonIndex === idx
                    ? 'bg-gradient-to-tr from-romantic-pink-500 to-rose-500 text-white shadow-md scale-110 ring-2 ring-pink-300'
                    : discoveredCards.has(reason.id)
                    ? 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                    : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                }`}
                aria-label={`Go to reason ${idx + 1}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {/* Main card */}
          <div className="w-full max-w-[280px] xs:max-w-[300px] h-64 xs:h-68 my-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCard.id}
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
                <FlipCard
                  card={currentCard}
                  index={activeReasonIndex}
                  isFlipped={isCurrentFlipped}
                  onToggle={() => handleToggleCard(currentCard.id)}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Deck controls */}
          {/* Tap anywhere to go to next reason */}
          <div
            onClick={() => {
              if (activeReasonIndex < totalCards - 1) {
                handleNextReason();
              }
            }}
            className="w-full py-4 text-center cursor-pointer text-romantic-deepRose font-semibold"
            aria-label="Tap to next reason"
          >
            Tap anywhere to continue →
          </div>
        </div>

        {/* Celebration banner when all discovered */}
        <AnimatePresence>
          {allDiscovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-4 w-full p-3.5 rounded-2xl bg-gradient-to-r from-romantic-pink-50 via-white to-romantic-lavender-50 border border-romantic-pink-300 shadow-sm text-center flex flex-col items-center"
            >
              <h4 className="font-romantic text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                "These are just 8 reasons. I could write a thousand more, and still never run out. ❤️"
              </h4>
              <p className="font-script text-base text-romantic-pink-600 mt-0.5">
                Forever fascinated by everything you are, Alka.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation to Phase 6 */}
        <div className="mt-5 pt-4 border-t border-romantic-pink-200/60 w-full flex flex-col items-center">
          <p className="text-xs text-slate-600 font-medium mb-2.5">
            And now... one last little surprise awaits you.
          </p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNavigateToFinalSurprise}
            className="group relative overflow-hidden px-6 py-3 rounded-full bg-gradient-to-r from-romantic-pink-500 via-romantic-rose to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-romantic-pink-300/60 shadow-romantic-pink-400/30 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            aria-label="Open Your Final Surprise"
          >
            <Gift className="w-4 h-4 text-amber-200 group-hover:rotate-12 transition-transform" />
            <span>Open Final Surprise 🎁</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
          <p className="text-[11px] text-slate-400 font-medium mt-2 flex items-center justify-center gap-1">
            <span>Every reason belongs to</span>
            <strong className="text-romantic-deepRose font-romantic font-semibold">Alka</strong>
            <span>from Ankit ❤️</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ReasonsSection;
