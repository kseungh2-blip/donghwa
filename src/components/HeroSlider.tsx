import React, { useState, useEffect } from 'react';
import { HERO_SLIDES, HeroSlide } from '../data/mockData';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from 'lucide-react';

interface HeroSliderProps {
  onSelectCta: (link: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onSelectCta }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentSlide: HeroSlide = HERO_SLIDES[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section className="relative w-full bg-[#1A1918] text-[#F8F7F2] overflow-hidden">
      {/* Background Image Container with Overlay */}
      <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Image */}
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 ease-linear"
              />
              {/* Gradient Dark Overlay for Legibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#1A1918]/90 via-[#1A1918]/65 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1918] via-transparent to-black/20" />
            </div>
          );
        })}

        {/* Slide Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-2xl space-y-4 sm:space-y-6">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[#FCFBF7] text-xs font-sans uppercase tracking-[0.25em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D5A27]" />
              {currentSlide.tag}
            </div>

            {/* Title */}
            <h1 className="font-serif-kr text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-[#FCFBF7] italic">
              {currentSlide.title}
            </h1>

            {/* Subtitle */}
            <p className="font-sans text-sm sm:text-base text-[#FCFBF7]/90 font-light tracking-[0.2em] uppercase">
              {currentSlide.subtitle}
            </p>

            {/* Description */}
            <p className="font-sans text-sm sm:text-base text-[#E5E2D9] font-light leading-relaxed max-w-xl opacity-90">
              {currentSlide.description}
            </p>

            <div className="pt-2 h-[1px] w-24 bg-white/40 my-4" />

            {/* Primary Action Button */}
            <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-4">
              <button
                id={`hero-cta-btn-${currentSlide.id}`}
                onClick={() => onSelectCta(currentSlide.primaryCtaLink)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] font-sans text-xs uppercase tracking-[0.2em] rounded-full transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>{currentSlide.primaryCtaText}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="#blog-section"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-[#FCFBF7] font-sans text-xs uppercase tracking-[0.2em] rounded-full backdrop-blur-xs transition-all border border-white/30"
              >
                <span>동화 매거진 보기</span>
              </a>
            </div>
          </div>
        </div>

        {/* Carousel Controls Bottom Bar */}
        <div className="absolute bottom-6 right-4 sm:right-8 z-30 flex items-center gap-4 bg-[#1A1A1A]/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 shadow-lg">
          {/* Index Counter */}
          <div className="text-xs font-serif tracking-widest text-[#FCFBF7]">
            <span className="text-[#FCFBF7] font-bold">0{currentIndex + 1}</span>
            <span className="mx-1 text-white/40">/</span>
            <span className="text-white/60">0{HERO_SLIDES.length}</span>
          </div>

          <div className="h-3 w-[1px] bg-white/20" />

          {/* Dots */}
          <div className="flex items-center gap-1.5">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                id={`hero-dot-${idx}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex
                    ? 'w-6 bg-[#2D5A27]'
                    : 'w-1.5 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="h-3 w-[1px] bg-white/20" />

          {/* Nav Controls */}
          <div className="flex items-center gap-1">
            <button
              id="hero-btn-prev"
              onClick={handlePrev}
              className="p-1 text-[#E5E2D9] hover:text-white transition-colors cursor-pointer"
              title="이전 슬라이드"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              id="hero-btn-playpause"
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 text-[#E5E2D9] hover:text-white transition-colors cursor-pointer"
              title={isPlaying ? '일시정지' : '재생'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <button
              id="hero-btn-next"
              onClick={handleNext}
              className="p-1 text-[#E5E2D9] hover:text-white transition-colors cursor-pointer"
              title="다음 슬라이드"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
