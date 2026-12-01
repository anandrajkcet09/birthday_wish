import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlipCard } from './FlipCard';
import { REASONS_DATA } from '../data/reasonsData';
import { soundController } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Heart, ArrowRight, Gift } from 'lucide-react';

interface ReasonsSectionProps {
  onNavigateToFinalSurprise: () => void;
  onBackToLetter?: () => void;
}

export const ReasonsSection: React.FC<ReasonsSectionProps> = ({
  onNavigateToFinalSurprise,
}) => {
  const [activeReasonIndex, setActiveReasonIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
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
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    setDiscoveredCards((prev) => new Set(prev).add(id));
  };

  const handleNextReason = () => {
    soundController.playChime();
    if (activeReasonIndex < totalCards - 1) {
      const nextIdx = activeReasonIndex + 1;
      setActiveReasonIndex(nextIdx);
      setFlippedCards((prev) => {
        const next = new Set(prev);
        next.delete(REASONS_DATA[nextIdx].id);
        return next;
      });
      setDiscoveredCards((prev) => new Set(prev).add(REASONS_DATA[nextIdx].id));
    }
  };

  // First tap flips the card; second tap advances to the next card
  const handleCardTap = () => {
    if (isCurrentFlipped) {
      if (activeReasonIndex < totalCards - 1) {
        handleNextReason();
      } else {
        handleToggleCard(currentCard.id);
      }
    } else {
      handleToggleCard(currentCard.id);
    }
  };

  const handleSelectReason = (index: number) => {
    soundController.playChime();
    setActiveReasonIndex(index);
    setFlippedCards((prev) => {
      const next = new Set(prev);
      next.delete(REASONS_DATA[index].id);
      return next;
    });
    setDiscoveredCards((prev) => new Set(prev).add(REASONS_DATA[index].id));
  };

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
      } catch {
        // fallback
      }
    }
  }, [allDiscovered, hasCelebratedAll]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 px-1.5 text-center select-none overflow-y-auto no-scrollbar"
    >
      <div className="w-full min-h-full glass-card rounded-3xl p-4 sm:p-5 shadow-lg relative overflow-hidden flex flex-col justify-between items-center border-2 border-white/90">
        {/* Ambient radiance */}
        <div className="absolute top-0 right-10 w-56 h-56 bg-romantic-pink-200/45 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-romantic-lavender-200/45 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center max-w-xl mx-auto mb-2"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full cute-badge text-romantic-deepRose text-xs font-semibold mb-1.5">
            <Heart className="w-3.5 h-3.5 text-romantic-pink-500 fill-romantic-pink-400" />
            <span>8 Reasons You're My Favourite</span>
          </div>
          <h2 className="font-romantic text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight leading-tight mb-1 text-glow">
            Reasons Why I Love You ❤️
          </h2>
          <p className="text-xs text-slate-600 font-medium">
            {isCurrentFlipped
              ? activeReasonIndex < totalCards - 1
                ? 'Tap card again for next reason 👉'
                : 'All 8 reasons revealed! 💖'
              : 'Tap card to reveal ✨'}
          </p>
        </motion.div>

        {/* Progress Indicator */}
        <span className="text-[11px] font-semibold text-romantic-deepRose bg-romantic-pink-50 px-3 py-0.5 rounded-full border border-romantic-pink-200 mb-2">
          {discoveredCards.size}/8 Discovered ❤️
        </span>

        {/* Deck View */}
        <div className="w-full flex flex-col items-center my-auto">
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
          <div className="w-full max-w-[275px] xs:max-w-[295px] h-60 xs:h-64 my-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCard.id}
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full h-full"
              >
                <FlipCard
                  card={currentCard}
                  index={activeReasonIndex}
                  isFlipped={isCurrentFlipped}
                  onToggle={handleCardTap}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Celebration banner when all discovered */}
        <AnimatePresence>
          {allDiscovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-3 w-full p-3 rounded-2xl bg-gradient-to-r from-romantic-pink-50 via-white to-romantic-lavender-50 border border-romantic-pink-300 shadow-sm text-center flex flex-col items-center"
            >
              <h4 className="font-romantic text-xs font-bold text-slate-800 leading-snug">
                "These are just 8 reasons. I could write a thousand more! ❤️"
              </h4>
              <p className="font-script text-base text-romantic-pink-600 mt-0.5">
                Forever yours, Alka.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation to Finale */}
        <div className="mt-3 pt-3 border-t border-romantic-pink-200/60 w-full flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNavigateToFinalSurprise}
            className="group relative overflow-hidden px-6 py-2.5 rounded-full bg-gradient-to-r from-romantic-pink-500 via-romantic-rose to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-romantic-pink-400/30 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            aria-label="Open Your Final Surprise"
          >
            <Gift className="w-4 h-4 text-amber-200 group-hover:rotate-12 transition-transform" />
            <span>Open Final Surprise 🎁</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
          <p className="text-[11px] text-slate-400 font-medium mt-1.5 flex items-center justify-center gap-1">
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
