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
      className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 px-1 text-center select-none"
    >
      {/* Main Glassmorphism Card */}
      <div className="w-full h-full glass-card rounded-3xl p-3.5 sm:p-5 shadow-lg relative overflow-hidden flex flex-col justify-between items-center border border-white/85">
        {/* Soft Background Halos */}
        <div className="absolute top-0 right-5 w-48 h-48 bg-romantic-pink-200/40 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-5 left-5 w-48 h-48 bg-romantic-lavender-200/40 rounded-full blur-2xl pointer-events-none" />

        {/* Card Header */}
        <div className="w-full flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-romantic-pink-100/90 border border-romantic-pink-200 text-romantic-deepRose text-xs font-semibold shadow-2xs mb-1">
            <MailOpen className="w-3.5 h-3.5 text-rose-500" />
            <span>A Letter From My Heart 💌</span>
          </div>

          <h2 className="font-romantic text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight leading-tight text-glow">
            From Ankit's Heart
          </h2>
        </div>

        {/* Center: Vintage Parchment Letter Paper (fits on mobile screen) */}
        <div className="w-full max-w-[340px] bg-gradient-to-b from-[#fffefc] via-[#fdfbf7] to-[#fbf7ee] rounded-2xl p-4 shadow-md border border-amber-200/70 text-left relative overflow-hidden my-auto">
          {/* Faint Lined Paper Pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'repeating-linear-gradient(transparent, transparent 23px, #fbcfe8 23px, #fbcfe8 24px)',
              backgroundPosition: '0 16px',
            }}
          />

          {/* Postal stamp badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-md border border-dashed border-rose-300 bg-white/80 text-[9px] font-bold text-rose-500 rotate-2">
            <Heart className="w-2.5 h-2.5 fill-current" />
            <span>ALKA & ANKIT</span>
          </div>

          {/* Letter Greeting */}
          <h3 className="font-romantic text-base xs:text-lg font-bold text-slate-800 mb-2 flex items-center gap-1.5 relative z-10">
            <span>{LOVE_LETTER.greeting}</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
          </h3>

          {/* Letter Paragraphs */}
          <div className="space-y-1.5 font-romantic text-slate-700 text-xs leading-relaxed relative z-10">
            {LOVE_LETTER.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Letter Signature */}
          <div className="mt-3 pt-2 border-t border-amber-200/60 flex items-center justify-between text-xs relative z-10">
            <span className="font-romantic text-slate-500">{LOVE_LETTER.closing}</span>
            <span className="font-script text-xl text-rose-600 font-bold">
              {LOVE_LETTER.signature} ❤️
            </span>
          </div>
        </div>

        {/* Card Footer & Next Action */}
        <div className="w-full pt-3 border-t border-romantic-pink-200/60 flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="group px-6 py-2.5 rounded-full bg-gradient-to-r from-romantic-pink-500 to-rose-500 hover:from-romantic-pink-600 hover:to-rose-600 text-white font-semibold text-xs xs:text-sm shadow-md shadow-pink-400/30 flex items-center gap-2 cursor-pointer"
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
