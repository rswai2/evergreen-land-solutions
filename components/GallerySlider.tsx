
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GALLERY_IMAGES } from '../constants';

const GallerySlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused, nextSlide]);

  return (
    <section className="py-24 bg-slate-900 overflow-hidden relative group">
      <div className="max-w-7xl mx-auto px-4 mb-12 flex flex-col md:flex-row md:items-end justify-between">
        <div className="mb-6 md:mb-0">
          <div className="inline-flex items-center space-x-2 text-action-orange mb-4">
            <Camera className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Eco-System Monitoring</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-heading font-extrabold text-white">The Biodiversity Gallery</h2>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={prevSlide}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-action-orange hover:border-action-orange transition-all active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextSlide}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-action-orange hover:border-action-orange transition-all active:scale-95"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div 
        className="relative h-[600px] w-full max-w-[1400px] mx-auto rounded-3xl overflow-hidden shadow-2xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {GALLERY_IMAGES.map((img, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-full object-cover transform scale-105"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
            
            {/* Caption */}
            <div className={`absolute bottom-0 left-0 p-8 lg:p-16 w-full transform transition-all duration-700 delay-300 ${
              idx === currentIndex ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl max-w-xl inline-block">
                <p className="text-action-orange font-bold text-xs uppercase tracking-[0.2em] mb-3">Verified Sightings</p>
                <h3 className="text-white text-3xl font-heading font-extrabold mb-4">{img.title}</h3>
                <p className="text-slate-200 text-lg leading-relaxed font-medium">
                  {img.caption}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slide Indicators */}
      <div className="flex justify-center space-x-3 mt-10">
        {GALLERY_IMAGES.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 transition-all duration-300 rounded-full ${
              idx === currentIndex ? 'w-12 bg-action-orange' : 'w-4 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default GallerySlider;
