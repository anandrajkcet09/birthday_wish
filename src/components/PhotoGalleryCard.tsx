import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PhotoLightbox } from './PhotoLightbox';
import { MEMORY_PHOTOS } from '../data/memoriesData';
import { Camera, ArrowRight, ChevronLeft, ChevronRight, Heart, Sparkles } from 'lucide-react';

interface PhotoGalleryCardProps {
  onNext: () => void;
}

export const PhotoGalleryCard: React.FC<PhotoGalleryCardProps> = ({ onNext }) => {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [selectedLightboxIdx, setSelectedLightboxIdx] = useState<number | null>(null);

  const currentPhoto = MEMORY_PHOTOS[activePhotoIdx];

  const handleNextLightbox = () => {
    if (selectedLightboxIdx !== null) {
      setSelectedLightboxIdx((selectedLightboxIdx + 1) % MEMORY_PHOTOS.length);
    }
  };

  const handlePrevLightbox = () => {
    if (selectedLightboxIdx !== null) {
      setSelectedLightboxIdx(
        (selectedLightboxIdx - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length
      );
    }
  };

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
        <div className="absolute top-0 left-5 w-48 h-48 bg-romantic-pink-200/40 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-5 right-5 w-48 h-48 bg-romantic-lavender-200/40 rounded-full blur-2xl pointer-events-none" />

        {/* Card Header */}
        <div className="w-full flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-romantic-pink-100/90 border border-romantic-pink-200 text-romantic-deepRose text-xs font-semibold shadow-2xs mb-1">
            <Camera className="w-3.5 h-3.5 text-rose-500" />
            <span>Our Little Memories 📸</span>
          </div>

          <h2 className="font-romantic text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight leading-tight text-glow">
            Photo Memories
          </h2>
          <p className="text-[11px] text-slate-500 font-medium">
            Tap photo to open full-screen view ✨
          </p>
        </div>

        {/* Center: Featured Polaroid Card with Direct Thumbnails */}
        <div className="w-full flex flex-col items-center my-auto">
          {/* Main Polaroid Frame */}
          <div
            onClick={() => setSelectedLightboxIdx(activePhotoIdx)}
            className="relative cursor-pointer group bg-white rounded-xl p-3 pb-4 shadow-xl border border-pink-100 max-w-[240px] xs:max-w-[260px] w-full transform hover:scale-102 transition-transform duration-300 active:scale-98"
          >
            {/* Washi tape decoration */}
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-rose-200/90 rounded-xs shadow-xs z-10" />

            <div className="relative aspect-4/3 w-full rounded-lg overflow-hidden bg-pink-50 mb-2 border border-pink-100">
              <img
                src={currentPhoto.imageUrl}
                alt={currentPhoto.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white/80 text-rose-500 text-[10px]">
                <Sparkles className="w-3 h-3" />
              </div>
            </div>

            <h3 className="font-script text-base xs:text-lg font-bold text-slate-800 leading-tight">
              {currentPhoto.caption}
            </h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">
              {currentPhoto.date} • Alka & Ankit ❤️
            </p>
          </div>

          {/* Mini 6 Thumbnails Row (Tap to switch) */}
          <div className="flex items-center gap-1.5 mt-3">
            {MEMORY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                onClick={() => setActivePhotoIdx(idx)}
                className={`w-8 h-8 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  activePhotoIdx === idx
                    ? 'border-rose-500 scale-110 shadow-md ring-2 ring-rose-200'
                    : 'border-white opacity-60 hover:opacity-100'
                }`}
                title={photo.caption}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Quick Arrow Switcher */}
          <div className="flex items-center gap-3 mt-2 text-xs font-semibold text-slate-600">
            <button
              onClick={() =>
                setActivePhotoIdx((prev) =>
                  prev > 0 ? prev - 1 : MEMORY_PHOTOS.length - 1
                )
              }
              className="p-1 rounded-full hover:bg-white/80 text-slate-500 hover:text-rose-500 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] text-slate-400">
              {activePhotoIdx + 1} of {MEMORY_PHOTOS.length}
            </span>
            <button
              onClick={() =>
                setActivePhotoIdx((prev) =>
                  prev < MEMORY_PHOTOS.length - 1 ? prev + 1 : 0
                )
              }
              className="p-1 rounded-full hover:bg-white/80 text-slate-500 hover:text-rose-500 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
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
            <span>Read My Love Letter 💌</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <p className="text-[11px] text-slate-400 font-medium mt-1.5 flex items-center justify-center gap-1">
            <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
            <span>Captured with love by</span>
            <strong className="text-romantic-deepRose font-romantic font-semibold">Ankit</strong>
            <span>for Alka</span>
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      <PhotoLightbox
        photos={MEMORY_PHOTOS}
        selectedIndex={selectedLightboxIdx}
        onClose={() => setSelectedLightboxIdx(null)}
        onNext={handleNextLightbox}
        onPrev={handlePrevLightbox}
      />
    </motion.div>
  );
};
