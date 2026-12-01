import React from 'react';
import { motion } from 'framer-motion';
import { LOVE_LETTER } from '../data/letterData';
import { MailOpen, ArrowRight, Heart, Sparkles } from 'lucide-react';

interface LoveLetterCardProps {
  onNext: () => void;
}

export const LoveLetterCard: React.FC<LoveLetterCardProps> = ({ onNext }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 px-1.5 text-center select-none overflow-y-auto no-scrollbar"
    >
      {/* Main Glassmorphism Card */}
      <div className="w-full min-h-full glass-card rounded-3xl p-4 sm:p-5 shadow-lg relative overflow-hidden flex flex-col justify-between items-center border-2 border-white/90">
        {/* Soft Background Halos */}
        <div className="absolute top-0 right-5 w-44 h-44 bg-romantic-pink-200/45 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-5 left-5 w-44 h-44 bg-romantic-lavender-200/45 rounded-full blur-2xl pointer-events-none" />

        {/* Card Header */}
        <div className="w-full flex flex-col items-center mb-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full cute-badge text-romantic-deepRose text-xs font-semibold mb-1">
            <MailOpen className="w-3.5 h-3.5 text-rose-500" />
            <span>A Letter From My Heart 💌</span>
          </div>

          <h2 className="font-romantic text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight leading-tight text-glow">
            For My Birthday Girl
          </h2>
        </div>

        {/* Center: Cute Pastel Stationary Letter */}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-[340px] bg-gradient-to-b from-[#fffefc] via-[#fff9fb] to-[#fdf6fa] rounded-2xl p-4 shadow-md border-2 border-pink-200/70 text-left relative overflow-hidden my-auto"
        >
          {/* Faint Lined Paper Pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(transparent, transparent 23px, #fbcfe8 23px, #fbcfe8 24px)',
              backgroundPosition: '0 16px',
            }}
          />

          {/* Cute Postal Stamp Badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full border border-dashed border-rose-300 bg-rose-50/90 text-[9px] font-bold text-rose-500 rotate-2 shadow-2xs">
            <Heart className="w-2.5 h-2.5 fill-current" />
            <span>ALKA & ANKIT</span>
          </div>

          {/* Letter Greeting */}
          <h3 className="font-romantic text-base xs:text-lg font-bold text-slate-800 mb-2 flex items-center gap-1.5 relative z-10">
            <span>{LOVE_LETTER.greeting}</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
          </h3>

          {/* Letter Paragraphs */}
          <div className="space-y-1.5 font-romantic text-slate-700 text-xs xs:text-[13px] leading-relaxed relative z-10">
            {LOVE_LETTER.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Letter Signature */}
          <div className="mt-3 pt-2 border-t border-pink-200/70 flex items-center justify-between text-xs relative z-10">
            <span className="font-romantic text-slate-500">{LOVE_LETTER.closing}</span>
            <span className="font-script text-xl text-rose-600 font-bold">
              {LOVE_LETTER.signature} ❤️
            </span>
          </div>
        </motion.div>

        {/* Card Footer & Next Action */}
        <div className="w-full pt-3 mt-2 border-t border-romantic-pink-200/60 flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="group px-6 py-2.5 rounded-full bg-gradient-to-r from-romantic-pink-500 via-rose-500 to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white font-semibold text-xs xs:text-sm shadow-md shadow-pink-400/30 flex items-center gap-2 cursor-pointer"
          >
            <span>Reasons Why I Love You ❤️</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <p className="text-[11px] text-slate-400 font-medium mt-1.5 flex items-center justify-center gap-1">
            <span>Written with pure love for</span>
            <strong className="text-romantic-deepRose font-romantic font-semibold">Alka</strong>
            <span>❤️</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
