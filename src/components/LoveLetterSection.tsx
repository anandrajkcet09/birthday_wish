import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InteractiveEnvelope } from './InteractiveEnvelope';
import { LetterPaper } from './LetterPaper';
import { soundController } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Sparkles, ArrowRight, MailOpen, RotateCcw } from 'lucide-react';

interface LoveLetterSectionProps {
  onNavigateToReasons: () => void;
  onBackToMemories?: () => void;
}

export const LoveLetterSection: React.FC<LoveLetterSectionProps> = ({
  onNavigateToReasons,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLetter = () => {
    if (isOpen) return;
    setIsOpen(true);

    soundController.playLetterOpen();

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#f43f71', '#fb7193', '#c084fc', '#ffd166'],
        disableForReducedMotion: true,
      });
    } catch {
      // safe fallback
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 w-full flex flex-col items-center py-2 px-1 text-center"
    >
      {/* Main Glassmorphism Container */}
      <div className="w-full glass-card rounded-3xl p-3 sm:p-5 shadow-lg relative overflow-hidden flex flex-col items-center text-center border border-white/80">
        {/* Soft Ambient Radiance */}
        <div className="absolute top-0 left-10 w-64 h-64 bg-romantic-pink-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-romantic-lavender-200/40 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center max-w-xl mx-auto mb-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-romantic-pink-100/90 border border-romantic-pink-200 text-romantic-deepRose text-xs font-medium shadow-2xs mb-1.5">
            <MailOpen className="w-3.5 h-3.5 text-romantic-pink-500" />
            <span>Pure Feelings</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
          </div>

          <h2 className="font-romantic text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight mb-1 text-glow">
            A Letter From My Heart
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            "Dil ki har baat, sirf tumhare naam..."
          </p>
        </motion.div>

        {/* 1. UNOPENED STATE: INTERACTIVE ENVELOPE */}
        {!isOpen && (
          <div className="w-full flex flex-col items-center my-2">
            <InteractiveEnvelope isOpen={false} onOpen={handleOpenLetter} />

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleOpenLetter}
              className="mt-4 px-6 py-2.5 rounded-full bg-gradient-to-r from-romantic-pink-500 to-rose-500 hover:from-romantic-pink-600 hover:to-rose-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-pink-400/30 flex items-center gap-2 cursor-pointer"
            >
              <span>Open Your Letter 💌</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            </motion.button>
          </div>
        )}

        {/* 2. OPENED STATE: LETTER PAPER */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center"
            >
              <div className="w-full flex justify-between items-center mb-2 px-1">
                <span className="text-xs font-semibold text-romantic-deepRose font-script">
                  From Ankit to Alka ❤️
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-romantic-deepRose transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Fold Letter</span>
                </button>
              </div>

              <LetterPaper onTypingComplete={() => {}} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3. NAVIGATION TO PHASE 5 (REASONS) */}
        <div className="mt-4 pt-3 border-t border-romantic-pink-200/60 w-full flex flex-col items-center">
          <p className="text-xs text-slate-600 font-medium mb-2">
            Still wondering why you're so special to me?
          </p>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNavigateToReasons}
            className="group relative overflow-hidden px-6 py-3 rounded-full bg-gradient-to-r from-romantic-pink-500 via-romantic-rose to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-romantic-pink-300/60 shadow-romantic-pink-400/30 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            aria-label="Let Me Tell You"
          >
            <span>Let Me Tell You ❤️</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <p className="text-[11px] text-slate-400 font-medium mt-1.5 flex items-center justify-center gap-1">
            <span>Written with endless love by</span>
            <strong className="text-romantic-deepRose font-romantic font-semibold">Ankit</strong>
            <span>for Alka ❤️</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default LoveLetterSection;
