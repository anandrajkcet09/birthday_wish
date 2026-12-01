import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GiftBox } from './GiftBox';
import { soundController } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Crown } from 'lucide-react';

interface LandingPageProps {
  onOpenSurprise: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenSurprise }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Audio sparkle
    soundController.playSurpriseFlourish();

    // Trigger sweet romantic confetti burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f43f71', '#fb7193', '#c084fc', '#ffd166', '#ffffff'],
        disableForReducedMotion: true,
      });

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#f43f71', '#d8b4fe', '#ff8fa3'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#f43f71', '#d8b4fe', '#ff8fa3'],
        });
      }, 250);
    } catch {
      // safe fallback if confetti fails
    }

    // Smooth transition delay so the gift opening animation is enjoyed
    setTimeout(() => {
      onOpenSurprise();
    }, 1050);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 px-1.5 text-center select-none overflow-y-auto no-scrollbar"
    >
      {/* Main Glassmorphism Card */}
      <motion.div
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full min-h-full glass-card rounded-3xl p-4 sm:p-5 flex flex-col justify-between items-center text-center relative overflow-hidden shadow-lg border-2 border-white/90"
      >
        {/* Subtle interior glow decorations */}
        <div className="absolute -top-6 right-1/4 w-36 h-36 bg-romantic-pink-200/45 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-6 left-1/4 w-36 h-36 bg-romantic-lavender-200/45 rounded-full blur-3xl pointer-events-none" />

        {/* Floating Greeting Pill */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full cute-badge text-romantic-deepRose text-xs font-semibold mb-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
          <span>Birthday Princess Surprise</span>
          <Heart className="w-3 h-3 text-romantic-pink-500 fill-romantic-pink-500" />
        </motion.div>

        {/* Cute Birthday Portrait Medallion */}
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative mb-2"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 bg-white/95 p-1.5 rounded-full shadow-md border border-pink-200 text-amber-500">
            <Crown className="w-4 h-4 fill-amber-300" />
          </div>
          <div className="w-24 h-24 xs:w-28 xs:h-28 rounded-full p-1 bg-gradient-to-tr from-romantic-pink-400 via-rose-300 to-romantic-lavender-400 shadow-lg">
            <img
              src="/photos/photo1.jpg"
              alt="Happy Birthday Alka"
              fetchPriority="high"
              className="w-full h-full rounded-full object-cover object-top border-2 border-white"
            />
          </div>
        </motion.div>

        {/* "Hey Alka ❤️" */}
        <motion.h1
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-romantic text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight mb-1 text-glow"
        >
          Happy Birthday,{' '}
          <span className="font-script text-romantic-deepRose text-3xl sm:text-4xl underline decoration-romantic-pink-300 decoration-wavy decoration-2">
            Alka
          </span>{' '}
          ❤️
        </motion.h1>

        {/* Warm Note */}
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-script text-base sm:text-lg text-romantic-pink-600 mb-2 italic px-2"
        >
          "Kyunki tumhare bina har khushi adhoori hai... bas ek tap aur jaadu shuru ✨"
        </motion.p>

        {/* Glowing animated gift box in the center */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
          className="w-full flex justify-center py-1 my-auto"
        >
          <GiftBox isOpening={isOpening} onClick={handleOpen} />
        </motion.div>

        {/* Interactive button: "Open Your Surprise 🎁" */}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-2 w-full max-w-xs"
        >
          <button
            onClick={handleOpen}
            disabled={isOpening}
            className="w-full relative group overflow-hidden px-6 py-3 rounded-full bg-gradient-to-r from-romantic-pink-500 via-romantic-rose to-romantic-lavender-500 hover:from-romantic-pink-600 hover:via-romantic-pink-500 hover:to-romantic-lavender-600 text-white font-semibold text-sm shadow-lg hover:shadow-romantic-pink-300/60 shadow-romantic-pink-400/40 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-85"
            aria-label="Open Your Surprise"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

            <span className="relative z-10 font-sans tracking-wide">
              {isOpening ? 'Opening Surprise...' : 'Open Your Surprise 🎁'}
            </span>

            {!isOpening && (
              <motion.span
                animate={{ scale: [1, 1.25, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="relative z-10 text-base"
              >
                ✨
              </motion.span>
            )}
          </button>

          <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1 font-medium mt-2">
            <span>Made with endless love by</span>
            <span className="font-semibold text-romantic-deepRose font-romantic">Ankit</span>
            <span>❤️</span>
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
