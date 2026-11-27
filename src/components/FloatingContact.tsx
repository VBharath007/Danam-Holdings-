import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  MessageSquareText,
  X,
  ClipboardEdit,
  PhoneCall,
  ArrowRight,
  ChevronRight,
  Clock
} from "lucide-react";
import { company } from "../data/company";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  // Close when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleToggle = () => {
    setHasInteracted(true);
    setOpen((prev) => !prev);
  };

  return (
    <div ref={containerRef} className="fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-50 select-none">
      {/* ============================================================== */}
      {/* SPEED DIAL POPOVER MENU (Flyout Card) */}
      {/* ============================================================== */}
      {open && (
        <div className="absolute bottom-16 sm:bottom-18 right-0 w-[calc(100vw-2rem)] max-w-[365px] sm:w-[380px] rounded-3xl border border-slate-200/90 bg-white/98 backdrop-blur-2xl p-4 sm:p-5 shadow-[0_25px_60px_-15px_rgba(10,25,8,0.35)] ring-1 ring-black/5 animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-200/80">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100/80 border border-emerald-300/60">
                <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-900">
                  Online Consultation
                </span>
              </div>
              <h3 className="text-base sm:text-[17px] font-black text-slate-900 tracking-tight mt-1.5">
                How can we help you?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-950 transition-colors cursor-pointer shadow-xs"
            >
              <X size={16} className="stroke-[2.5]" />
            </button>
          </div>

          {/* Quick Actions List */}
          <div className="mt-3.5 flex flex-col gap-2.5">
            {/* 1. Contact & Estimation Form */}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5 hover:border-emerald-600/60 hover:bg-white hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-800 text-white shadow-md shadow-emerald-600/25 ring-2 ring-emerald-500/20 group-hover:scale-105 transition-transform">
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-transparent to-white/30" />
                <ClipboardEdit size={22} className="stroke-[2.2]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-[13px] sm:text-sm font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    Online Project Enquiry
                  </h4>
                  <ChevronRight size={16} className="text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  Get 3D Elevation, BOQ &amp; Cost Estimate
                </p>
              </div>
            </Link>

            {/* 2. Official WhatsApp Chat */}
            <a
              href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
                "Hello Danam Holdings, I would like to discuss a construction/interior project."
              )}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3.5 rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-r from-emerald-50/70 via-emerald-50/40 to-white p-3.5 hover:border-emerald-500 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2fe675] via-[#25d366] to-[#128c7e] text-white shadow-md shadow-emerald-500/35 ring-2 ring-emerald-400/30 group-hover:scale-105 transition-transform">
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-transparent to-white/30" />
                <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 1.67c2.2 0 4.26.86 5.82 2.42 1.56 1.56 2.41 3.63 2.41 5.83 0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.14l-.3-.18-3.12.82.83-3.04-.2-.32a8.196 8.196 0 01-1.25-4.38c0-4.54 3.7-8.24 8.24-8.24zm-3.51 3.66c-.16 0-.43.06-.66.31-.22.25-.85.84-.85 2.06 0 1.22.89 2.39 1.01 2.56.13.17 1.74 2.66 4.2 3.72.59.25 1.04.4 1.4.52.59.18 1.13.16 1.56.09.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28-.24-.13-1.45-.72-1.68-.8-.22-.09-.39-.13-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.1-.51.11-.12.25-.3.38-.44.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.13-.53-1.28-.73-1.76-.19-.47-.39-.4-.54-.41-.15-.01-.32-.02-.48-.02z"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-[13px] sm:text-sm font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    WhatsApp Chat
                  </h4>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow-xs">Fast</span>
                </div>
                <p className="text-xs font-semibold text-emerald-900 mt-0.5">
                  Instant Reply &amp; Site Consultation
                </p>
              </div>
            </a>

            {/* 3. Direct Phone Call */}
            <a
              href={company.phoneHref}
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5 hover:border-emerald-600/60 hover:bg-white hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#102208] via-[#23490f] to-[#163309] text-white shadow-md shadow-black/25 ring-2 ring-emerald-900/20 group-hover:scale-105 transition-transform">
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-transparent to-white/25" />
                <PhoneCall size={21} className="stroke-[2.2]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-[13px] sm:text-sm font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    Call Civil Desk
                  </h4>
                  <ChevronRight size={16} className="text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-xs font-extrabold text-emerald-800 tracking-wide mt-0.5">
                  {company.phone} &bull; Direct Support
                </p>
              </div>
            </a>
          </div>

          {/* Working Hours Footer */}
          <div className="mt-3.5 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-bold text-slate-700">
              <Clock size={13} className="text-emerald-700 stroke-[2.2]" />
              <span>{company.hours}</span>
            </span>
            <Link
              to="/contact#office"
              onClick={() => {
                setOpen(false);
                if (window.location.pathname === "/contact") {
                  const el = document.getElementById("office");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }
              }}
              className="inline-flex items-center gap-1 font-extrabold text-emerald-800 hover:text-emerald-950 bg-emerald-100/70 hover:bg-emerald-100 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
            >
              <span>View Office</span>
              <ArrowRight size={11} className="stroke-[2.5]" />
            </Link>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* ROCK-SOLID FLOATING ACTION TRIGGER (NO GLITCH) */}
      {/* ============================================================== */}
      <div className="relative group">
        {/* Desktop Side Tooltip on Hover (External so button dimensions never shift) */}
        {!open && (
          <div className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 hidden sm:block whitespace-nowrap rounded-full bg-deep text-white px-3.5 py-1.5 text-xs font-bold shadow-xl border border-brand/30">
            <span>Quick Enquiry</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleToggle}
          aria-label={open ? "Close quick contact menu" : "Open quick contact options"}
          aria-expanded={open}
          className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-transform duration-200 cursor-pointer focus:outline-none select-none ${
            open
              ? "bg-deep text-white shadow-xl scale-95 ring-4 ring-black/20"
              : "bg-gradient-to-br from-[#5ec427] via-[#469e1b] to-[#244c0d] text-white shadow-[0_10px_25px_rgba(45,89,17,0.45)] ring-4 ring-brand/25 hover:scale-105 active:scale-95"
          }`}
        >
          {/* Subtle Top 3D Gloss */}
          {!open && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/35 to-transparent" />
          )}

          {/* Notification Badge ("1") - Stable, No Jittering Bounce */}
          {!open && !hasInteracted && (
            <span className="absolute -top-1 -right-1 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-white text-[10px] font-bold shadow-md border-2 border-white pointer-events-none">
              1
            </span>
          )}

          {/* Centered Clean Icon */}
          <div className="relative z-10 flex items-center justify-center">
            {open ? (
              <X size={22} className="stroke-[2.5]" />
            ) : (
              <MessageSquareText size={24} className="stroke-[2.2] drop-shadow-sm" />
            )}
          </div>
        </button>
      </div>
    </div>
  );
}
