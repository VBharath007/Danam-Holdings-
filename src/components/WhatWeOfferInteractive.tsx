import { useState } from "react";
import { Link } from "react-router-dom";
import { services, type Service } from "../data/company";

// Duplicate the list so the right-to-left marquee loops seamlessly and infinitely
const MARQUEE_SERVICES: Service[] = [...services, ...services];

export default function WhatWeOfferInteractive() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="mt-6">
      {/* Header: Clean WHAT WE OFFER label without the View All Services button */}
      <div className="mb-2.5 flex items-center">
        <span className="text-[11px] font-bold uppercase tracking-wider text-mut">
          What We Offer
        </span>
      </div>

      {/* 
        Continuous Right-to-Left Marquee Slider:
        - `overflow-hidden w-full max-w-full`: Guarantees 0 horizontal scroll on mobile!
        - Smooth fade masks on both edges for seamless flow
      */}
      <div
        className="group relative w-full max-w-full overflow-hidden py-1"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => {
          setTimeout(() => setIsPaused(false), 2000);
        }}
      >
        {/* Left edge fade gradient mask */}
        <div className="pointer-events-none absolute left-0 inset-y-0 w-8 sm:w-14 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />

        {/* Right edge fade gradient mask */}
        <div className="pointer-events-none absolute right-0 inset-y-0 w-8 sm:w-14 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

        {/* Marquee Track moving from Right to Left */}
        <div
          className="animate-marquee-rtl flex items-center gap-2.5 py-1"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
        >
          {MARQUEE_SERVICES.map((s, idx) => (
            <Link
              key={`${s.slug || s.title}-${idx}`}
              to={`/services#${s.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-tint/60 hover:bg-white hover:border-brand/70 hover:text-brand-dark hover:shadow-xs px-3.5 py-1.5 text-xs font-medium text-deep transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 select-none active:scale-95"
            >
              {/* Green indicator dot */}
              <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
              <span>{s.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

