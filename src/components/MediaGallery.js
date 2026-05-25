"use client";

import React, { useState } from "react";

export default function MediaGallery({ images, title }) {
  const [activeImage, setActiveImage] = useState(images[0]);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleThumbnailClick = (img, index) => {
    setActiveImage(img);
    setActiveIndex(index);
  };

  return (
    <div className="space-y-4">
      {/* Large Featured Image Display */}
      <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/5 bg-zinc-950 group">
        <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none z-10" />

        <img
          src={activeImage}
          alt={`${title} - View ${activeIndex + 1}`}
          className="object-cover w-full h-full transition-all duration-700 ease-out group-hover:scale-102"
        />

        {/* Bottom Title Bar Indicator overlay — All upgraded to at least 16px (text-base) */}
        <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/45 backdrop-blur-md border border-white/5 flex justify-between items-center z-10">
          <div>
            <span className="text-base uppercase tracking-[0.1em] font-heading font-semibold text-amber-500/80 block mb-1">
              Cinematic Showcase
            </span>
            <span className="text-base sm:text-lg font-bold text-white truncate max-w-[200px] sm:max-w-md block">
              {title}
            </span>
          </div>
          <span className="text-base font-bold font-heading text-[#cbb279] bg-white/5 px-4 py-2.5 rounded-xl border border-white/5 shrink-0">
            {activeIndex + 1} / {images.length}
          </span>
        </div>
      </div>

      {/* Interactive Thumbnails Row */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => handleThumbnailClick(img, index)}
            className={`relative aspect-[16/10] w-full rounded-2xl overflow-hidden border transition-all duration-300 ${
              activeIndex === index
                ? "border-[#cbb279] ring-2 ring-[#cbb279]/10 opacity-100 scale-[0.98]"
                : "border-white/5 opacity-60 hover:opacity-100 hover:scale-[1.02]"
            }`}
          >
            <img
              src={img}
              alt={`${title} Thumbnail ${index + 1}`}
              className="object-cover w-full h-full"
            />
            {activeIndex === index && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
