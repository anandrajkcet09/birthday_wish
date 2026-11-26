import React from 'react';
import { motion } from 'framer-motion';
import { TimelineMoment } from '../types';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';

interface StoryMomentCardProps {
  moment: TimelineMoment;
  part: number;
  totalParts?: number;
  imageUrl?: string;
  onNext: () => void;
}

export const StoryMomentCard: React.FC<StoryMomentCardProps> = ({
  moment,
  part,
  totalParts = 3,
  imageUrl,
  onNext,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 px-1 text-center select-none"
    >
      {/* Main Glassmorphism Card */}
      <div className="w-full h-full glass-card rounded-3xl p-4 sm:p-5 shadow-lg relative overflow-hidden flex flex-col justify-between items-center border border-white/85">
        {/* Soft Background Halos */}
        <div className="absolute top-0 right-5 w-48 h-48 bg-romantic-pink-200/40 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-5 left-5 w-48 h-48 bg-romantic-lavender-200/40 rounded-full blur-2xl pointer-events-none" />

        {/* Card Header & Tag */}
        <div className="w-full flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-romantic-pink-100/90 border border-romantic-pink-200 text-romantic-deepRose text-xs font-semibold shadow-2xs mb-1.5">
            <Heart className="w-3 h-3 fill-current text-rose-500" />
            <span>Our Story • Part {part} of {totalParts}</span>
          </div>

          <span className="text-[11px] text-slate-400 font-medium">
            {moment.date}
          </span>
        </div>

        {/* Center Memory Illustration & Story Text */}
        <div className="w-full flex flex-col items-center my-auto px-1 max-w-sm">
          {/* Illustration Container */}
          {imageUrl && (
            <div className="relative w-36 h-28 xs:w-40 xs:h-30 rounded-2xl overflow-hidden shadow-md border-2 border-white mb-3 bg-gradient-to-tr from-pink-100 to-purple-100">
              <img
                src={imageUrl}
                alt={moment.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-1 right-1.5 px-2 py-0.5 rounded-full bg-white/80 backdrop-blur-xs text-[9px] font-bold text-romantic-deepRose">
                {moment.tag}
              </div>
            </div>
          )}

          {/* Title */}
          <h2 className="font-romantic text-xl xs:text-2xl font-extrabold text-slate-800 tracking-tight leading-tight mb-2.5 text-glow">
            {moment.title}
          </h2>

          {/* Heartfelt Description */}
          <div className="p-3.5 rounded-2xl bg-white/70 backdrop-blur-xs border border-pink-100 shadow-2xs">
            <p className="text-xs xs:text-sm text-slate-700 leading-relaxed font-sans font-medium text-left">
              "{moment.description}"
            </p>
          </div>
        </div>

        {/* Card Footer & Action */}
        <div className="w-full pt-3 border-t border-romantic-pink-200/60 flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="group px-6 py-2.5 rounded-full bg-gradient-to-r from-romantic-pink-500 to-rose-500 hover:from-romantic-pink-600 hover:to-rose-600 text-white font-semibold text-xs xs:text-sm shadow-md shadow-pink-400/30 flex items-center gap-2 cursor-pointer"
          >
            <span>{part === totalParts ? 'See Photo Memories 📸' : 'Next Story Memory ✨'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <p className="text-[11px] text-slate-400 font-medium mt-2 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Cherished by</span>
            <strong className="text-romantic-deepRose font-romantic font-semibold">Ankit</strong>
            <span>for Alka ❤️</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
