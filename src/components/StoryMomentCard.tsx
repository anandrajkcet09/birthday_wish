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
      className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 px-1.5 text-center select-none overflow-y-auto no-scrollbar"
    >
      {/* Cute Pastel Story Card */}
      <div className="w-full min-h-full glass-card rounded-3xl p-4 sm:p-5 shadow-lg relative overflow-hidden flex flex-col justify-between items-center border-2 border-white/90">
        {/* Soft Background Halos */}
        <div className="absolute -top-6 right-2 w-40 h-40 bg-romantic-pink-200/45 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-6 left-2 w-40 h-40 bg-romantic-lavender-200/45 rounded-full blur-2xl pointer-events-none" />

        {/* Card Header & Tag */}
        <div className="w-full flex flex-col items-center mb-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full cute-badge text-romantic-deepRose text-xs font-semibold mb-1">
            <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
            <span>Our Story • Part {part} of {totalParts}</span>
            <span>🎀</span>
          </div>

          <span className="text-[11px] text-slate-500 font-medium">
            {moment.date}
          </span>
        </div>

        {/* Center Cute Polaroid Photo & Story Text */}
        <div className="w-full flex flex-col items-center my-auto px-1 max-w-sm">
          {imageUrl && (
            <motion.div
              initial={{ scale: 0.92, rotate: -2 }}
              animate={{ scale: 1, rotate: part % 2 === 0 ? 1.5 : -1.5 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="relative bg-white p-2 pb-3 rounded-2xl shadow-lg border border-pink-100 mb-3"
            >
              {/* Washi tape */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-romantic-pink-200/90 rounded-xs shadow-2xs z-10" />
              <div className="relative w-36 h-44 xs:w-40 xs:h-48 rounded-xl overflow-hidden bg-pink-50">
                <img
                  src={imageUrl}
                  alt={moment.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-1.5 flex items-center justify-center gap-1 text-[10px] font-bold text-romantic-deepRose">
                <span>{moment.tag}</span>
              </div>
            </motion.div>
          )}

          {/* Title */}
          <h2 className="font-romantic text-lg xs:text-xl font-extrabold text-slate-800 tracking-tight leading-tight mb-2 text-glow">
            {moment.title}
          </h2>

          {/* Heartfelt Description */}
          <div className="p-3 rounded-2xl bg-gradient-to-br from-white/90 to-romantic-pink-50/70 backdrop-blur-xs border border-pink-200/70 shadow-2xs">
            <p className="text-xs xs:text-[13px] text-slate-700 leading-relaxed font-sans font-medium text-left">
              "{moment.description}"
            </p>
          </div>
        </div>

        {/* Card Footer & Action */}
        <div className="w-full pt-3 mt-2 border-t border-romantic-pink-200/60 flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="group px-6 py-2.5 rounded-full bg-gradient-to-r from-romantic-pink-500 via-rose-500 to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white font-semibold text-xs xs:text-sm shadow-md shadow-pink-400/30 flex items-center gap-2 cursor-pointer"
          >
            <span>{part === totalParts ? 'See Cute Photo Album 📸' : 'Next Memory ✨'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <p className="text-[11px] text-slate-400 font-medium mt-1.5 flex items-center justify-center gap-1">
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
