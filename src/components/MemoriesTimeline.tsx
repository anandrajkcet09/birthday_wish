import React from 'react';
import { motion } from 'framer-motion';
import { TimelineMoment } from '../types';
import { Heart, Sparkles, Smile, Infinity as InfinityIcon } from 'lucide-react';

interface MemoriesTimelineProps {
  moments: TimelineMoment[];
}

export const MemoriesTimeline: React.FC<MemoriesTimelineProps> = ({ moments }) => {
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Sparkles className="w-4 h-4 text-amber-500 fill-amber-300" />;
      case 1:
        return <Heart className="w-4 h-4 text-romantic-pink-500 fill-romantic-pink-400" />;
      case 2:
        return <Smile className="w-4 h-4 text-purple-500" />;
      default:
        return <InfinityIcon className="w-4 h-4 text-rose-500" />;
    }
  };

  return (
    <div className="relative w-full py-4 px-1">
      {/* Timeline Vertical Track */}
      <div className="absolute left-4 top-6 bottom-6 w-0.5 bg-gradient-to-b from-romantic-pink-300 via-romantic-rose to-romantic-lavender-300 pointer-events-none" />

      <div className="space-y-6">
        {moments.map((moment, index) => {
          return (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex items-start"
            >
              {/* Timeline Node Badge */}
              <div className="absolute left-4 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-romantic-pink-400 shadow-md flex items-center justify-center z-10">
                {getIcon(index)}
              </div>

              {/* Content Card */}
              <div className="ml-10 w-[calc(100%-2.5rem)]">
                <div className="glass-card rounded-2xl p-4 shadow-md border border-white/90 hover:shadow-lg transition-all duration-300 text-left">
                  {/* Tag / Date */}
                  <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
                    {moment.tag && (
                      <span className="px-2.5 py-0.5 rounded-full bg-romantic-pink-100/90 text-romantic-deepRose text-[10px] font-semibold tracking-wide">
                        {moment.tag}
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400 font-medium">
                      {moment.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="font-romantic text-base font-bold text-slate-800 mb-1 leading-snug">
                    {moment.title}
                  </h4>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    {moment.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
