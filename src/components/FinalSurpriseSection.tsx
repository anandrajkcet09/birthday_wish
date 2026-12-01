import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundController } from '../utils/audio';
import confetti from 'canvas-confetti';
import {
  Heart,
  Sparkles,
  RotateCcw,
  Moon,
  Cloud,
  Stars,
  Send,
} from 'lucide-react';

interface FinalSurpriseSectionProps {
  onReplay: () => void;
  onBackToReasons?: () => void;
}

export const FinalSurpriseSection: React.FC<FinalSurpriseSectionProps> = ({
  onReplay,
}) => {
  const [loveSent, setLoveSent] = useState(false);
  const [burstScale, setBurstScale] = useState(1);

  const handleSendLove = () => {
    soundController.playHeartBurst();
    setBurstScale(1.3);
    setTimeout(() => setBurstScale(1), 400);
    setLoveSent(true);

    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.65 },
        colors: ['#f43f71', '#fb7193', '#c084fc', '#ffd166', '#ffffff', '#e11d57'],
      });

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 60,
          origin: { x: 0.1, y: 0.5 },
          colors: ['#ffd166', '#f43f71', '#c084fc'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 60,
          origin: { x: 0.9, y: 0.5 },
          colors: ['#ffd166', '#f43f71', '#c084fc'],
        });
      }, 300);
    } catch {
      // safe fallback
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 w-full h-full py-2 px-1.5 flex flex-col justify-between items-center text-white overflow-y-auto no-scrollbar select-none"
    >
      {/* CINEMATIC NIGHT SKY BACKGROUND (contained in phone card) */}
      <div className="absolute inset-0 pointer-events-none -z-20 bg-gradient-to-b from-[#090b16] via-[#1a102f] to-[#3a1c3d]" />

      {/* Soft Moonlight Corona & Crescent Moon */}
      <div className="absolute top-6 right-5 pointer-events-none select-none -z-10">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-amber-100/20 blur-3xl"
        />
        <motion.div
          animate={{ rotate: [-2, 3, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex items-center justify-center"
        >
          <Moon className="w-12 h-12 text-amber-100/90 drop-shadow-[0_0_20px_rgba(254,243,199,0.7)] fill-amber-50/20" />
          <Sparkles className="w-4 h-4 text-amber-200 absolute -top-1 -left-2 animate-pulse" />
        </motion.div>
      </div>

      {/* Gentle Floating Night Clouds */}
      <motion.div
        animate={{ x: [-20, 30, -20] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-16 left-[-5%] opacity-20 pointer-events-none -z-10"
      >
        <Cloud className="w-44 h-20 text-romantic-lavender-200 blur-sm" />
      </motion.div>

      {/* Twinkling Night Stars */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.2 }}
            animate={{
              opacity: [0.2, 0.9, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + (i % 4),
              repeat: Infinity,
              delay: (i * 0.4) % 3,
            }}
            style={{
              top: `${(i * 19 + 7) % 90}%`,
              left: `${(i * 23 + 11) % 95}%`,
            }}
            className="absolute text-amber-200/80"
          >
            <span className="text-[10px]">✦</span>
          </motion.div>
        ))}
      </div>

      {/* Main Glassmorphism Cinematic Container */}
      <div className="w-full min-h-full rounded-3xl p-4 sm:p-5 shadow-2xl relative overflow-hidden flex flex-col justify-between items-center text-center border border-white/20 bg-black/35 backdrop-blur-xl">
        {/* Ambient Interior Halo */}
        <div className="absolute top-0 right-1/4 w-56 h-56 bg-romantic-pink-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-56 h-56 bg-romantic-lavender-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Cinematic Header */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center max-w-xl mx-auto mb-2"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-romantic-pink-200 text-xs font-medium shadow-sm mb-2 backdrop-blur-md">
            <Stars className="w-3.5 h-3.5 text-amber-300" />
            <span>Under The Starlight</span>
            <Moon className="w-3 h-3 text-amber-200" />
          </div>

          {/* Couple Keepsake Photo */}
          <div className="relative mb-2">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-romantic-pink-400 via-amber-200 to-romantic-lavender-400 shadow-[0_0_25px_rgba(244,63,113,0.45)]">
              <img
                src="/photos/photo3.jpg"
                alt="Alka and Ankit together"
                loading="lazy"
                className="w-full h-full rounded-full object-cover object-top border-2 border-white/90"
              />
            </div>
            <span className="absolute -bottom-1 -right-1 bg-rose-500 text-white rounded-full p-1 shadow-md border border-white/70">
              <Heart className="w-3 h-3 fill-white" />
            </span>
          </div>

          <h2 className="font-romantic text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight mb-0.5 drop-shadow-md">
            One Last Thing, My <span className="font-script text-romantic-pink-300 text-2xl sm:text-3xl">Alka...</span>
          </h2>

          <p className="font-script text-sm sm:text-base text-romantic-pink-200">
            "Kyunki tumse behtar koi aur ho hi nahi sakta..."
          </p>
        </motion.div>

        {/* FINAL BIRTHDAY MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full mx-auto my-2 p-3.5 rounded-2xl bg-white/10 border border-white/20 shadow-inner backdrop-blur-md text-left font-romantic text-slate-100 text-xs leading-relaxed space-y-1.5"
        >
          <p>
            If I could make one wish today, it would be to see you smile every single day.
          </p>
          <p className="text-romantic-pink-200 font-semibold">
            You are one of the most beautiful parts of my life.
          </p>
          <p>
            No matter how many birthdays come and go, I hope you always remember how special you are.
          </p>
          <p className="text-romantic-rose font-bold text-sm pt-1 font-romantic text-center">
            Happy Birthday, Alka! ❤️
          </p>
        </motion.div>

        {/* SPECIAL HEART INTERACTION */}
        <div className="w-full flex flex-col items-center my-2">
          <div className="relative flex items-center justify-center my-2 cursor-pointer" onClick={handleSendLove}>
            <motion.div
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-24 h-24 rounded-full bg-gradient-to-tr from-romantic-pink-500 via-rose-500 to-romantic-lavender-500 blur-2xl pointer-events-none"
            />

            <motion.div
              animate={{ scale: burstScale }}
              transition={{ type: 'spring', stiffness: 350, damping: 15 }}
              whileHover={{ scale: 1.12 }}
              className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-tr from-rose-600 via-romantic-deepRose to-pink-500 shadow-[0_0_25px_rgba(244,63,113,0.8)] border border-white/50 flex items-center justify-center text-white"
            >
              <Heart className="w-8 h-8 fill-white text-white drop-shadow-md animate-pulse" />
            </motion.div>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleSendLove}
            className="group relative overflow-hidden px-6 py-2.5 rounded-full bg-gradient-to-r from-romantic-pink-500 via-rose-500 to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white font-semibold text-sm shadow-xl shadow-romantic-pink-500/40 transition-all duration-300 flex items-center gap-2 cursor-pointer mt-1"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
            <Send className="w-3.5 h-3.5 text-amber-200 group-hover:translate-x-0.5 -rotate-12 transition-transform" />
            <span>Send You All My Love ❤️</span>
          </motion.button>

          <AnimatePresence>
            {loveSent && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', damping: 14 }}
                className="mt-2.5 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white font-romantic font-semibold text-xs shadow-lg backdrop-blur-md flex items-center gap-1.5"
              >
                <span>Sending you endless love, hugs and happiness! ❤️</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300 shrink-0" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* FINAL SIGNATURE & REPLAY */}
        <div className="w-full mt-2 pt-3 border-t border-white/20 flex flex-col items-center text-center">
          <p className="font-romantic text-[10px] uppercase tracking-widest text-slate-300">
            Forever Your Favourite Person
          </p>
          <span className="font-script text-2xl sm:text-3xl text-romantic-pink-300 font-bold tracking-wider drop-shadow-md mb-2">
            With Love, Ankit ❤️
          </span>

          <button
            onClick={onReplay}
            className="group px-5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 text-xs font-semibold transition-all duration-300 shadow-md flex items-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95"
            aria-label="Replay Our Story"
          >
            <RotateCcw className="w-3.5 h-3.5 group-hover:-rotate-90 transition-transform duration-300" />
            <span>Replay Our Story ↻</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
