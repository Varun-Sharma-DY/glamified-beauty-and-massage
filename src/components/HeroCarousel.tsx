import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Award, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PORTFOLIO_SLIDES = [
  {
    title: "Signature BIAB Work",
    tag: "BIAB Nails",
    desc: "Achieve ultimate strength and premium high-shine shape matching with natural builder gel overlays.",
    imageUrl: "/portfolio/portfolio1.jpeg",
  },
  {
    title: "Hand-Painted Nail Artistry",
    tag: "Nail Art",
    desc: "Bespoke fine-line detailing, brilliant chrome arches, and contemporary gold foil accents.",
    imageUrl: "/portfolio/portfolio2.jpeg",
  },
  {
    title: "Sculpted Acrylic Extensions",
    tag: "Acrylic Nails",
    desc: "Premium full length luxury extensions engineered for maximum impact and flawless endurance.",
    imageUrl: "/portfolio/portfolio3.jpeg",
  },
  {
    title: "Luxury BIAB Nails",
    tag: "BIAB Nails",
    desc: "Premium builder gel overlays designed for durable nail strengthening and elegant length.",
    imageUrl: "/portfolio/portfolio4.jpeg",
  },
  {
    title: "Premium Gel Polish Overlay",
    tag: "Gel Nails",
    desc: "High-gloss, chip-resistant rich gel color combined with meticulous cuticle hydration.",
    imageUrl: "/portfolio/portfolio5.jpeg",
  },
  {
    title: "Bespoke Manicure & Luxury Art",
    tag: "Custom Nail Design",
    desc: "Precision shaping, custom accents, and elegant botanical-infused hand care tailored to you.",
    imageUrl: "/portfolio/portfolio6.jpeg",
  },
  {
    title: "National Salon Recognition",
    tag: "UK Hair & Beauty Awards 2022 Finalist",
    desc: "Proudly recognized nationally for safety, elite client care, and outstanding creative standards.",
    imageUrl: "/portfolio/uk awards.png",
  }
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % PORTFOLIO_SLIDES.length);
    }, 5000); // 5 seconds for slow, premium rhythm
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  const nextSlide = () => {
    stopAutoPlay();
    setCurrentIndex((prev) => (prev + 1) % PORTFOLIO_SLIDES.length);
    startAutoPlay();
  };

  const prevSlide = () => {
    stopAutoPlay();
    setCurrentIndex((prev) => (prev - 1 + PORTFOLIO_SLIDES.length) % PORTFOLIO_SLIDES.length);
    startAutoPlay();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isSwipeLeft = distance > 50;
    const isSwipeRight = distance < -50;

    if (isSwipeLeft) {
      nextSlide();
    } else if (isSwipeRight) {
      prevSlide();
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <div
      id="hero-portfolio-carousel"
      className="relative w-full h-[380px] sm:h-[450px] lg:h-[520px] rounded-2xl overflow-hidden shadow-2xl bg-white border border-[#EFE7E2]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.01 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
          id={`slide-${currentIndex}`}
        >
          {/* Subtle luxurious ambient black-to-transparent gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 z-10" id="slide-gradient" />
          
          <img
            src={PORTFOLIO_SLIDES[currentIndex].imageUrl}
            alt={PORTFOLIO_SLIDES[currentIndex].title}
            className="w-full h-full object-cover object-center transform transition-transform duration-[5000ms] scale-100 hover:scale-102"
            loading="lazy"
            onError={(e) => {
              // fallback gracefully to dynamic unsplash if empty file can't render
              e.currentTarget.src = `https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop`;
            }}
          />

          {/* Interactive Dynamic Text & Brand Stamp */}
          <div 
            className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10 z-20 flex flex-col items-start text-white text-left"
            id="slide-info-overlay"
          >
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#E8C7CC] font-bold bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 mb-3.5 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#D9C5A1]" />
              {PORTFOLIO_SLIDES[currentIndex].tag}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-wide font-bold max-w-lg leading-tight text-white mb-2">
              {PORTFOLIO_SLIDES[currentIndex].title}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-200 mt-1 font-medium max-w-sm leading-relaxed">
              {PORTFOLIO_SLIDES[currentIndex].desc}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav Actions */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-[#E8C7CC] hover:text-white transition-all duration-350 focus:outline-none cursor-pointer"
        aria-label="Previous slide"
        id="carousel-prev"
      >
        <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-[#E8C7CC] hover:text-white transition-all duration-350 focus:outline-none cursor-pointer"
        aria-label="Next slide"
        id="carousel-next"
      >
        <ChevronRight className="w-5 h-5 stroke-[2.5]" />
      </button>

      {/* Bottom pagination indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex space-x-2" id="carousel-bullets">
        {PORTFOLIO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => { stopAutoPlay(); setCurrentIndex(idx); startAutoPlay(); }}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              idx === currentIndex ? "w-8 bg-[#E8C7CC]" : "w-2 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
