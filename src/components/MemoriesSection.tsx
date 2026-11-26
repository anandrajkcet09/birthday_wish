import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PolaroidCard } from './PolaroidCard';
import { PhotoLightbox } from './PhotoLightbox';
import { MEMORY_PHOTOS, TIMELINE_MOMENTS } from '../data/memoriesData';
import {
  Heart,
  Sparkles,
  ArrowRight,
  Camera,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface MemoriesSectionProps {
  onNavigateToLetter: () => void;
  onBackToCelebration?: () => void;
}

export const MemoriesSection: React.FC<MemoriesSectionProps> = ({
  onNavigateToLetter,
}) => {
  // Tab: 'moments' (the 3 stories: College Gate, Station, Laughter) or 'photos' (the 6 polaroids)
  const [activeTab, setActiveTab] = useState<'moments' | 'photos'>('moments');
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const currentStory = TIMELINE_MOMENTS[activeStoryIndex];

  const handleNextPhoto = () => {
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % MEMORY_PHOTOS.length);
    }
  };

  const handlePrevPhoto = () => {
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex(
        (selectedPhotoIndex - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length
      );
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
      <div className="w-full glass-card rounded-3xl p-3 sm:p-5 shadow-lg relative overflow-hidden flex flex-col items-center border border-white/80">
        {/* Soft Ambient Radiance */}
        <div className="absolute top-0 right-10 w-64 h-64 bg-romantic-pink-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-romantic-lavender-200/40 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center max-w-xl mx-auto mb-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-romantic-pink-100/90 border border-romantic-pink-200 text-romantic-deepRose text-xs font-medium shadow-2xs mb-1.5">
            <Heart className="w-3.5 h-3.5 text-romantic-pink-500 fill-romantic-pink-400" />
            <span>Alka & Ankit's Special Journey</span>
          </div>

          <h2 className="font-romantic text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight mb-1 text-glow">
            Our Little Memories ❤️
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            "Pata hi nahi chala waqt kab itna haseen ho gaya..."
          </p>
        </motion.div>

        {/* Top Segmented Tab Switcher */}
        <div className="inline-flex items-center p-1 rounded-full bg-slate-100/90 border border-slate-200 mb-4 shadow-inner">
          <button
            onClick={() => setActiveTab('moments')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'moments'
                ? 'bg-white text-romantic-deepRose shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Our Story (3 Moments) ✨</span>
          </button>
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'photos'
                ? 'bg-white text-romantic-deepRose shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Photo Album (6) 📸</span>
          </button>
        </div>

        {/* 1. TAB: OUR STORY CARDS (The College Gate, Station, Laughter Moments) */}
        {activeTab === 'moments' && (
          <div className="w-full flex flex-col items-center">
            {/* Story Indicator Dots */}
            <div className="flex items-center gap-2 mb-3">
              {TIMELINE_MOMENTS.map((moment, idx) => (
                <button
                  key={moment.id}
                  onClick={() => setActiveStoryIndex(idx)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    activeStoryIndex === idx
                      ? 'bg-gradient-to-r from-romantic-pink-500 to-rose-500 text-white shadow-xs scale-105'
                      : 'bg-white/80 text-slate-500 hover:bg-white border border-pink-100'
                  }`}
                >
                  Story #{idx + 1}
                </button>
              ))}
            </div>

            {/* Active Story Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStory.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-[340px] bg-gradient-to-b from-white via-romantic-cream-100 to-pink-50/60 rounded-2xl p-5 shadow-md border border-romantic-pink-200/80 text-left relative overflow-hidden"
              >
                {/* Decorative glow badge */}
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-romantic-pink-100 text-romantic-deepRose text-[10px] font-bold tracking-wide">
                    {currentStory.tag}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {currentStory.date}
                  </span>
                </div>

                <h3 className="font-romantic text-lg font-bold text-slate-800 mb-2 leading-snug">
                  {currentStory.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans font-normal">
                  {currentStory.description}
                </p>

                <div className="mt-4 pt-3 border-t border-romantic-pink-200/60 flex items-center justify-between text-[11px] text-romantic-deepRose font-script">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>Special memory with Alka</span>
                  </span>
                  <span>Ankit ❤️</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Story Navigation Controls */}
            <div className="flex items-center gap-3 mt-3.5">
              <button
                onClick={() =>
                  setActiveStoryIndex((prev) => Math.max(0, prev - 1))
                }
                disabled={activeStoryIndex === 0}
                className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-slate-700 text-xs font-semibold border border-romantic-pink-200 shadow-2xs disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <span className="text-xs font-semibold text-slate-500">
                {activeStoryIndex + 1} of {TIMELINE_MOMENTS.length}
              </span>

              <button
                onClick={() =>
                  setActiveStoryIndex((prev) =>
                    Math.min(TIMELINE_MOMENTS.length - 1, prev + 1)
                  )
                }
                disabled={activeStoryIndex === TIMELINE_MOMENTS.length - 1}
                className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-slate-700 text-xs font-semibold border border-romantic-pink-200 shadow-2xs disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* 2. TAB: PHOTO ALBUM (6 Polaroids in 2-col Scrapbook Grid) */}
        {activeTab === 'photos' && (
          <div className="w-full">
            <p className="text-[11px] text-slate-500 mb-2 italic">
              Tap any photo to view in full screen ✨
            </p>
            <div className="w-full grid grid-cols-2 gap-2.5 sm:gap-3 py-1 px-0.5">
              {MEMORY_PHOTOS.map((photo, index) => (
                <PolaroidCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  onClick={() => setSelectedPhotoIndex(index)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Navigation to Phase 4 (Love Letter) */}
        <div className="mt-5 pt-4 border-t border-romantic-pink-200/60 w-full flex flex-col items-center">
          <p className="text-xs text-slate-600 font-medium mb-2.5">
            These memories are beautiful, but I have a letter for you...
          </p>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNavigateToLetter}
            className="group relative overflow-hidden px-6 py-3 rounded-full bg-gradient-to-r from-romantic-pink-500 via-romantic-rose to-romantic-lavender-500 hover:from-romantic-pink-600 hover:to-romantic-lavender-600 text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-romantic-pink-300/60 shadow-romantic-pink-400/30 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            aria-label="Read My Letter"
          >
            <span>Read My Letter 💌</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <p className="text-[11px] text-slate-400 font-medium mt-2 flex items-center justify-center gap-1">
            <span>Written just for</span>
            <strong className="text-romantic-deepRose font-romantic font-semibold">Alka</strong>
            <span>by Ankit ❤️</span>
          </p>
        </div>
      </div>

      {/* FULL-SCREEN PHOTO LIGHTBOX MODAL */}
      <PhotoLightbox
        photos={MEMORY_PHOTOS}
        selectedIndex={selectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
        onNext={handleNextPhoto}
        onPrev={handlePrevPhoto}
      />
    </motion.div>
  );
};

export default MemoriesSection;
