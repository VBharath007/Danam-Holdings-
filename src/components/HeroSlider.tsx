import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Eyebrow from "./Eyebrow";

export interface SlideData {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
}

const slides: SlideData[] = [
  {
    image: "/hhupdate/home1.webp",
    eyebrow: "Construction • Interior • Project Management • Renovation",
    title: "Your Trusted Partner in Construction & Civil Engineering",
    text: "From planning and design to construction and handover, we deliver quality work with transparent costing and timely completion.",
  },
  {
    image: "/hhupdate/home2.webp",
    eyebrow: "Residential & Commercial Landmark Projects",
    title: "Crafting Architectural Excellence with Precision",
    text: "Engineered for endurance and styled for sophistication. Every detail executed with uncompromising quality and safety.",
  },
  {
    image: "/hhupdate/home3.webp",
    eyebrow: "Comprehensive Turnkey Solutions in Madurai",
    title: "End-to-End Civil Engineering & Infrastructure",
    text: "From soil testing and structural design to final handover, our expert engineers ensure seamless timelines and peace of mind.",
  },
  {
    image: "/hhupdate/home4.webp",
    eyebrow: "Modern Interiors & Structural Remodeling",
    title: "Transforming Spaces into Inspiring Environments",
    text: "Bespoke interior design and structural renovation tailored to your vision, built with premium materials that stand the test of time.",
  },
  {
    image: "/hhupdate/home5.webp",
    eyebrow: "Engineering Trust & Enduring Value",
    title: "Transparent Costing, Honest Workmanship, On-Time Delivery",
    text: "Proud members of BAI, FACCE, MBCC, and Consuma. Experience proven construction excellence you can always count on.",
  },
  {
    image: "/hhupdate/home6.webp",
    eyebrow: "Architectural Planning • 2D & 3D Floor Layouts • Custom Design",
    title: "Smart Space Planning & Architectural Concept Designs",
    text: "Precision 2D & 3D rendered floor plans customized to maximize ventilation, natural lighting, and modern lifestyle convenience.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Automatic slide rotation every 6.5 seconds (resets timer smoothly on every slide change)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6500);
    return () => clearInterval(interval);
  }, [current, isPaused, nextSlide]);

  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart - touchEnd;
    if (distance > 50) {
      nextSlide();
    } else if (distance < -50) {
      prevSlide();
    }
    setTouchStart(null);
  };

  return (
    <div
      className="relative bg-deep text-white overflow-hidden min-h-0 sm:min-h-[580px] lg:min-h-[640px] sm:flex sm:items-center select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ============================================================== */}
      {/* 1. DESKTOP VIEW (sm and above): Full-bleed cinematic landscape */}
      {/* ============================================================== */}
      <div className="hidden sm:block absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          />
        ))}

        {/* Desktop Gradient: smooth transition from dark left to 100% visible building on right */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(16,34,8,0.92) 0%, rgba(16,34,8,0.68) 42%, rgba(16,34,8,0.18) 75%, transparent 100%)",
          }}
        />
      </div>

      {/* Desktop Content on Left */}
      <div className="hidden sm:block container-x relative z-20 w-full pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16">
        <div className="max-w-lg lg:max-w-[580px]">
          <div key={current} className="transition-all">
            <div className="animate-hero-eyebrow">
              <Eyebrow light>{slides[current].eyebrow}</Eyebrow>
            </div>
            <h1 className="animate-hero-title mb-3 mt-3 font-sans text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight leading-snug sm:leading-tight text-white drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)]">
              {slides[current].title}
            </h1>
            <p className="animate-hero-text font-sans text-sm sm:text-base text-white/95 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] max-w-xl">
              {slides[current].text}
            </p>
          </div>

          <div key={`btns-${current}`} className="animate-hero-btn mt-6 sm:mt-7 flex flex-row items-center gap-3 sm:gap-4">
            <Link to="/contact" className="btn btn-bright group inline-flex w-auto px-6 py-3.5 shadow-md shadow-black/40">
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/services" className="btn btn-ghost inline-flex w-auto px-6 py-3.5 shadow-md shadow-black/30">
              Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Navigation Chevrons */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="group absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 hidden sm:flex h-11 w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-brand hover:bg-brand hover:text-deep active:scale-95 focus:outline-none cursor-pointer shadow-lg"
      >
        <ChevronLeft className="h-6 w-6 transition-transform group-hover:-translate-x-0.5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="group absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 hidden sm:flex h-11 w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-brand hover:bg-brand hover:text-deep active:scale-95 focus:outline-none cursor-pointer shadow-lg"
      >
        <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-0.5" />
      </button>

      {/* Desktop Slide Indicators */}
      <div className="hidden sm:flex absolute bottom-12 sm:bottom-16 lg:bottom-18 left-1/2 -translate-x-1/2 z-30 items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
              current === idx ? "w-7 bg-brand shadow-sm shadow-brand/40" : "w-2 bg-white/45 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* ============================================================== */}
      {/* 2. MOBILE VIEW (< sm): Full image showcase + Clean text card  */}
      {/* ============================================================== */}
      <div className="sm:hidden container-x relative z-20 w-full pt-20 pb-8">
        {/* Full Image Showcase Card - 100% visible architectural render */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-xl">
          {slides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.title}
              loading={index === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full ${
                index === 5 ? "object-contain bg-white" : "object-cover"
              } transition-opacity duration-1000 ease-in-out ${
                index === current ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />
          ))}

          {/* Subtle bottom edge vignette on image for indicator contrast (photo slides only) */}
          {current !== 5 && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
          )}

          {/* Controls on Image bottom bar */}
          <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between z-10">
            {/* Prev / Next mini buttons */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 active:scale-90 cursor-pointer shadow-sm hover:bg-brand hover:text-deep hover:border-brand transition-colors"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 active:scale-90 cursor-pointer shadow-sm hover:bg-brand hover:text-deep hover:border-brand transition-colors"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Dot Indicators */}
            <div className="flex items-center gap-1.5 bg-black/55 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    current === idx ? "w-5 bg-brand" : "w-1.5 bg-white/45 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>

            {/* Slide Counter badge */}
            <span className="text-[10px] font-mono font-semibold text-white/90 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/15">
              {current + 1} / {slides.length}
            </span>
          </div>
        </div>

        {/* Slide Content Card - Clean, readable, never overlaps image */}
        <div className="mt-3.5 rounded-2xl bg-white/[0.06] border border-white/12 p-4 shadow-lg backdrop-blur-xs">
          <div key={current} className="transition-all">
            {/* Eyebrow */}
            <div className="animate-hero-eyebrow flex items-center gap-2 mb-2">
              <span className="h-0.5 w-4 bg-brand rounded-full shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand line-clamp-1">
                {slides[current].eyebrow}
              </span>
            </div>

            {/* Title */}
            <h1 className="animate-hero-title font-sans text-lg min-[360px]:text-xl font-bold tracking-tight text-white leading-snug">
              {slides[current].title}
            </h1>

            {/* Description */}
            <p className="animate-hero-text mt-1.5 text-xs text-white/80 leading-relaxed">
              {slides[current].text}
            </p>
          </div>

          {/* Action buttons */}
          <div key={`mob-btns-${current}`} className="animate-hero-btn mt-4 flex flex-col min-[360px]:grid min-[360px]:grid-cols-2 gap-2.5">
            <Link
              to="/contact"
              className="btn btn-bright flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider shadow-md shadow-black/40"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/services"
              className="btn btn-ghost flex items-center justify-center px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider shadow-md shadow-black/30"
            >
              Our Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
