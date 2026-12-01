import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BirthdayCake } from './BirthdayCake';
import { TypingMessage } from './TypingMessage';
import { soundController } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';

interface CelebrationScreenProps {
  onNavigateToMemories: () => void;
  onBackToLanding?: () => void;
}

export const CelebrationScreen: React.FC<CelebrationScreenProps> = ({
  onNavigateToMemories,
}) => {
  const [wished, setWished] = useState(false);

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#f43f71', '#fb7193', '#c084fc', '#ffd166', '#ffffff', '#e11d57'],
      });

      setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 60,
          origin: { x: 0.1, y: 0.5 },
          colors: ['#ffd166', '#f43f71', '#c084fc'],
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 60,
          origin: { x: 0.9, y: 0.5 },
          colors: ['#ffd166', '#f43f71', '#c084fc'],
        });
      }, 350);

      setTimeout(() => {
        confetti({
          particleCount: 70,
          spread: 100,
          origin: { y: 0.4 },
          colors: ['#f43f71', '#fb7193', '#c084fc', '#ffd166'],
        });
      }, 700);
    } catch {
      // Fallback
    }
  };

  const handleMakeWish = () => {
    if (wished) return;
    setWished(true);
    soundController.playCandleBlow();
    triggerCelebration();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 px-1.5 text-center select-none overflow-y-auto no-scrollbar"
    >
      {/* Main Glassmorphism Celebration Card */}
      <div className="w-full min-h-full glass-card rounded-3xl p-4 sm:p-5 flex flex-col justify-between items-center text-center relative overflow-hidden shadow-lg border-2 border-white/90">
        {/* Soft Decorative Ambient Halos */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-romantic-pink-200/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-romantic-lavender-200/50 rounded-full blur-3xl pointer-events-none" />

        {/* Floating Celebration Header Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full cute-badge text-romantic-deepRose text-xs font-semibold mb-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
          <span>Make a Birthday Wish</span>
          <span className="text-sm">🎂</span>
        </motion.div>

        {/* Header */}
        <motion.h1
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-romantic text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight mb-0.5 text-glow"
        >
          Happy Birthday, <span className="font-script text-romantic-deepRose text-3xl sm:text-4xl">Alka</span>! ❤️
        </motion.h1>

        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xs sm:text-sm text-slate-600 font-medium mb-2"
        >
          Today is all about you, <span className="font-script text-romantic-deepRose text-base font-bold">Princess</span> 🌸
        </motion.p>

        {/* Animated Birthday Cake Component */}
        <div className="w-full my-auto py-1">
          <BirthdayCake wished={wished} onMakeWish={handleMakeWish} />
        </div>

        {/* Celebration Message */}
        <AnimatePresence>
          {wished && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full mt-2"
            >
              <TypingMessage
                message="Happy Birthday, my Alka! You make every ordinary moment feel magical. I hope your year is filled with endless smiles, laughter, and love! ❤️"
                speed={24}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation to Story Memories */}
        <div className="mt-4 pt-3 border-t border-romantic-pink-200/60 w-full flex flex-col items-center">
          <p className="text-xs text-slate-600 font-medium mb-2 flex items-center justify-center gap-1">
            <span>Ready to see our cute memories?</span>
            <Heart className="w-3.5 h-3.5 text-romantic-pink-500 fill-romantic-pink-400" />
          </p>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNavigateToMemories}
            className="group relative overflow-hidden px-6 py-2.5 rounded-full bg-gradient-to-r from-romantic-pink-500 via-romantic-rose to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-romantic-pink-400/30 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            aria-label="Let's Go to Memories"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
            <span>Let's Go ❤️</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
