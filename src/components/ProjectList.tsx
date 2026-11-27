import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  MapPin,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  LayoutGrid,
  List,
  X,
  Camera,
  ChevronLeft,
  ChevronRight,
  Play
} from "lucide-react";
import { projects, company, type Project } from "../data/company";

const isVideoUrl = (url?: string) => Boolean(url && /\.(mp4|webm|ogg|mov)$/i.test(url));

const InstagramIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg className={`${className} fill-none stroke-current stroke-[2.2]`} viewBox="0 0 24 24" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
  </svg>
);

interface Props {
  limit?: number;
  showFilters?: boolean;
  highlightedSlug?: string;
}

export default function ProjectList({ limit, showFilters = true, highlightedSlug }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Auto-open modal gallery if direct project hash is clicked
  useEffect(() => {
    if (highlightedSlug) {
      const match = projects.find(
        (p) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === highlightedSlug
      );
      if (match) {
        const timer = setTimeout(() => {
          setActiveModalProject(match);
          setActiveImgIdx(0);
        }, 500);
        return () => clearTimeout(timer);
      }
    }
  }, [highlightedSlug]);

  // Current active modal images array
  const currentImages = useMemo(() => {
    if (!activeModalProject) return [];
    if (activeModalProject.images && activeModalProject.images.length > 0) {
      return activeModalProject.images;
    }
    return [activeModalProject.image || "/hhupdate/home1.webp"];
  }, [activeModalProject]);

  // Next / Previous helpers
  const handleNext = () => {
    if (!currentImages.length) return;
    setActiveImgIdx((prev) => (prev < currentImages.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    if (!currentImages.length) return;
    setActiveImgIdx((prev) => (prev > 0 ? prev - 1 : currentImages.length - 1));
  };

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    if (isVideoUrl(currentImages[activeImgIdx])) {
      setTouchStartX(null);
      return;
    }
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  // When opening a project modal, reset active image to 0, start autoplay, and lock background scroll
  const handleOpenProject = (p: Project) => {
    setActiveImgIdx(0);
    setIsPlaying(true);
    setIsHovered(false);
    setActiveModalProject(p);
  };

  // Autoplay slideshow every 4.5 seconds with pause on hover (pauses on video)
  useEffect(() => {
    if (!activeModalProject || !isPlaying || isHovered || currentImages.length <= 1) return;
    if (isVideoUrl(currentImages[activeImgIdx])) return;

    const interval = setInterval(() => {
      setActiveImgIdx((prev) => (prev < currentImages.length - 1 ? prev + 1 : 0));
    }, 4500);

    return () => clearInterval(interval);
  }, [activeModalProject, isPlaying, isHovered, currentImages.length, activeImgIdx]);

  // Close modal on Escape key, Arrow keys for next/prev, and prevent background scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalProject(null);
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };
    if (activeModalProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalProject, currentImages]);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.category) {
        if (p.category.includes("&")) {
          p.category.split("&").forEach((c) => set.add(c.trim()));
        } else {
          set.add(p.category);
        }
      }
    });
    return ["All", ...Array.from(set)];
  }, []);

  // Filtered list
  const filteredProjects = useMemo(() => {
    let result = projects;
    if (selectedCategory !== "All") {
      result = result.filter((p) =>
        p.category?.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }
    return limit ? result.slice(0, limit) : result;
  }, [selectedCategory, limit]);

  return (
    <div className="w-full">
      {/* Category Pills & View Mode Bar (Only shown if showFilters is true) */}
      {showFilters && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-line/60 pb-5">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide backdrop-blur-md transition-all duration-300 border ${isSelected
                    ? "border-brand-dark bg-brand-dark text-white shadow-lg shadow-brand/20 scale-[1.02]"
                    : "border-white/80 bg-white/60 text-ink/75 hover:bg-white/90 hover:text-ink shadow-sm"
                    }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${isSelected ? "bg-white/20 text-white" : "bg-white/80 text-mut"
                      }`}
                  >
                    {cat === "All"
                      ? projects.length
                      : projects.filter((p) =>
                        p.category?.toLowerCase().includes(cat.toLowerCase())
                      ).length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* View Toggle Buttons */}
          <div className="flex items-center gap-1 self-end sm:self-auto rounded-xl border border-white/80 bg-white/60 p-1 backdrop-blur-md shadow-sm">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${viewMode === "grid"
                ? "bg-white text-brand-dark shadow-sm"
                : "text-mut hover:text-ink"
                }`}
              title="Grid View"
              aria-label="Grid View"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">Cards</span>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${viewMode === "list"
                ? "bg-white text-brand-dark shadow-sm"
                : "text-mut hover:text-ink"
                }`}
              title="List View"
              aria-label="List View"
            >
              <List className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">List</span>
            </button>
          </div>
        </div>
      )}

      {/* Grid View Matching Exact Architectural Luxury Design */}
      {viewMode === "grid" ? (
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((p) => {
            const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            const isHighlighted = highlightedSlug === slug;
            return (
              <article
                key={p.name}
                id={slug}
                onClick={() => handleOpenProject(p)}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b from-[#0e1d10] via-[#09150b] to-[#050c07] shadow-[0_15px_40px_-5px_rgba(0,0,0,0.45)] transition-all duration-500 hover:-translate-y-2 hover:border-brand/50 hover:shadow-[0_25px_50px_rgba(45,89,17,0.35)] scroll-mt-28 sm:scroll-mt-36 ${
                  isHighlighted ? "ring-4 ring-brand shadow-[0_0_35px_rgba(85,170,34,0.7)] scale-[1.02]" : ""
                }`}
              >
              {/* Top Image Container - Taller & Fully Visible */}
              <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-neutral-900">
                <img
                  src={p.image || "/hhupdate/home1.webp"}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Multiple Media Badge (Photos & Video) */}
                {p.images && p.images.length > 1 && (
                  <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-2.5 py-1 sm:px-3 text-[11px] sm:text-xs font-semibold text-white shadow-md backdrop-blur-md transition-transform group-hover:scale-105">
                    {p.images.some(isVideoUrl) ? (
                      <>
                        <Play className="h-3 w-3 fill-brand text-brand shrink-0" />
                        <span>
                          {p.images.filter((m) => !isVideoUrl(m)).length} Photos •{" "}
                          {p.images.filter(isVideoUrl).length}{" "}
                          {p.images.filter(isVideoUrl).length > 1 ? "Videos" : "Video"}
                        </span>
                      </>
                    ) : (
                      <>
                        <Camera className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-brand shrink-0" />
                        <span>{p.images.length} Photos</span>
                      </>
                    )}
                  </div>
                )}

                {/* Floating Top Right Frosted Dark Glass Arrow Button */}
                <div className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-brand group-hover:bg-brand group-hover:text-deep group-hover:shadow-lg">
                  <ArrowUpRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                {/* Minimal Seam Gradient - Thin 36px so it never darkens or blocks the building photo */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t from-[#0e1d10] to-transparent opacity-85" />
              </div>

              {/* Card Body */}
              <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  {/* Clean Location Eyebrow */}
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5 text-brand shrink-0" />
                    <span className="text-white/90">{p.location}</span>
                  </div>

                  {/* Title in Elegant Serif White */}
                  <h3 className="mt-2.5 sm:mt-3 font-serif text-xl sm:text-[1.65rem] font-bold leading-tight text-white transition-colors duration-300 group-hover:text-brand">
                    {p.name}
                  </h3>
                </div>

                {/* Bottom View Details Pill Button */}
                <div className="mt-5 pt-1 flex items-center justify-between">
                  <div className="inline-flex items-center gap-3 rounded-full border border-brand/40 bg-white/5 py-1.5 pl-4 pr-1.5 backdrop-blur-md shadow-sm transition-all duration-300 group-hover:border-brand group-hover:bg-brand/10 group-hover:shadow-[0_0_20px_rgba(85,170,34,0.3)]">
                    <span className="text-xs font-bold text-white">View Details</span>
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-deep transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </div>
                  </div>
                </div>

                {/* Architectural Topographic Contour Lines SVG (Bottom Right) */}
                <svg
                  className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 opacity-20 transition-opacity duration-500 group-hover:opacity-35"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M40 200C50 170 80 150 120 160C160 170 180 140 200 130" stroke="#55aa22" strokeWidth="1" />
                  <path d="M20 200C35 155 75 130 125 145C175 160 190 125 200 110" stroke="#55aa22" strokeWidth="1" />
                  <path d="M0 200C20 140 70 110 130 130C190 150 195 105 200 90" stroke="#55aa22" strokeWidth="1" />
                  <path d="M-20 200C5 125 65 90 135 115C205 140 200 85 200 70" stroke="#55aa22" strokeWidth="1" />
                  <path d="M-40 200C-10 110 60 70 140 100C220 130 205 65 200 50" stroke="#55aa22" strokeWidth="1" />
                </svg>
              </div>
            </article>
          );
        })}
      </div>
      ) : (
        /* Modern Interactive List View with Glassmorphism */
        <div className="mt-8 divide-y divide-line/60 rounded-3xl border border-white/85 bg-white/65 shadow-[0_8px_30px_rgb(0,0,0,0.05)] backdrop-blur-2xl overflow-hidden">
          {filteredProjects.map((p, idx) => {
            const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            const isHighlighted = highlightedSlug === slug;
            return (
              <div
                key={p.name}
                id={slug}
                onClick={() => handleOpenProject(p)}
                className={`group flex cursor-pointer flex-col sm:flex-row sm:items-center justify-between gap-4 p-4.5 sm:px-6 sm:py-5 transition-all duration-300 hover:bg-white/70 scroll-mt-28 sm:scroll-mt-36 ${
                  isHighlighted ? "bg-tint/70 ring-2 ring-brand" : ""
                }`}
              >
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="font-serif text-lg sm:text-xl font-bold text-leaf/80 group-hover:text-brand">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-line bg-gray-100">
                  <img
                    src={p.image || "/hhupdate/home1.webp"}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-110"
                  />
                  {p.images && p.images.length > 1 && (
                    <span className="absolute bottom-0.5 right-0.5 rounded-md bg-black/70 px-1 text-[9px] font-bold text-white">
                      +{p.images.length}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-deep transition-colors group-hover:text-leaf">
                    {p.name}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-mut">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-leaf" />
                      {p.location}
                    </span>
                    {p.scope && (
                      <span className="hidden md:inline-block text-ink/60">
                        • {p.scope}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="flex items-center justify-between sm:justify-end gap-3 self-end sm:self-center border-t sm:border-0 border-line/40 pt-2 sm:pt-0 w-full sm:w-auto">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 border border-emerald-200/80 backdrop-blur-sm">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  Completed
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/80 text-leaf transition-all duration-300 group-hover:bg-brand group-hover:text-white group-hover:border-brand">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}      {/* CINEMATIC FULL-SCREEN IMMERSIVE SHOWCASE OVERLAY */}
      {activeModalProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[99999] flex flex-col h-[100dvh] bg-[#050a07] overflow-hidden text-white animate-in fade-in duration-300"
          >
            {/* Top Minimal Frosted Glass Header */}
            <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-black/60 px-4 py-2.5 sm:px-8 sm:py-3.5 backdrop-blur-2xl shadow-lg shrink-0">
              <div className="flex items-center gap-3 overflow-hidden">
                <h2 className="text-base sm:text-2xl font-bold font-serif text-white truncate">
                  {activeModalProject.name}
                </h2>
                <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/90 shrink-0 backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 text-brand" />
                  <span>{activeModalProject.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                {/* Photo / Video Counter */}
                {currentImages.length > 1 && (
                  <div className="flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-2.5 py-1 sm:px-3 text-xs font-semibold text-white/90 backdrop-blur-md">
                    {isVideoUrl(currentImages[activeImgIdx]) ? (
                      <>
                        <Play className="h-3 w-3 fill-brand text-brand" />
                        <span className="text-brand font-bold">Video</span>
                        <span className="text-white/60">
                          ({activeImgIdx + 1} / {currentImages.length})
                        </span>
                      </>
                    ) : (
                      <>
                        <Camera className="h-3.5 w-3.5 text-brand" />
                        <span>
                          {activeImgIdx + 1} / {currentImages.length}
                        </span>
                      </>
                    )}
                  </div>
                )}

                {/* Watch Reel Button in Header if available */}
                {activeModalProject.instagramUrl && (
                  <a
                    href={activeModalProject.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90 text-white px-3 py-1.5 text-xs font-bold shadow-md shadow-pink-500/25 transition-all hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                    title="Watch Project Reel on Instagram"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 text-white" />
                    <span className="hidden xs:inline">Watch Reel</span>
                    <ArrowUpRight className="h-3 w-3 stroke-[2.5]" />
                  </a>
                )}

                {/* Sleek High-Contrast Close Button */}
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white text-white hover:text-black px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-bold tracking-wider backdrop-blur-md shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shrink-0"
                  aria-label="Close project view"
                  title="Close (Esc)"
                >
                  <span>Close</span>
                  <X className="h-4 w-4 stroke-[2.5]" />
                </button>
              </div>
            </header>

            {/* Center Stage: Massive High-Res Photo Display with Tap/Arrow Navigation */}
            <main
              className="relative z-10 flex-1 w-full flex items-center justify-center min-h-0 px-2 sm:px-6 py-1 select-none overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Outer Photo Box with Glow Aura */}
              <div className="relative flex items-center justify-center max-h-full max-w-full">
                {/* Emerald Green Backlight Aura */}
                <div className="absolute -inset-6 bg-brand/15 rounded-3xl blur-3xl pointer-events-none transition-all duration-700" />
                {/* Deep Shadow Glow behind the photo */}
                <div className="absolute -inset-2 bg-black/90 rounded-3xl blur-xl pointer-events-none" />

                {isVideoUrl(currentImages[activeImgIdx]) ? (
                  <div className="relative z-30 flex flex-col items-center justify-center max-h-[71vh] sm:max-h-[76vh] lg:max-h-[78vh] w-auto max-w-[96vw] lg:max-w-5xl rounded-2xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.95)] border border-brand/40 bg-black">
                    <video
                      key={currentImages[activeImgIdx]}
                      src={currentImages[activeImgIdx]}
                      controls
                      autoPlay
                      playsInline
                      preload="auto"
                      className="max-h-[71vh] sm:max-h-[76vh] lg:max-h-[78vh] w-full h-auto object-contain bg-black focus:outline-none"
                    />
                  </div>
                ) : activeModalProject.instagramUrl ? (
                  <div className="relative group/photo overflow-hidden rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] border border-white/20 transition-all duration-300 hover:border-pink-500/60">
                    <a
                      href={activeModalProject.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block cursor-pointer select-none"
                      title="Click photo to watch Reel on Instagram"
                    >
                      <img
                        key={activeImgIdx}
                        src={currentImages[activeImgIdx] || activeModalProject.image || "/hhupdate/home1.webp"}
                        alt={`${activeModalProject.name} photo ${activeImgIdx + 1}`}
                        className="relative z-10 max-h-[71vh] sm:max-h-[76vh] lg:max-h-[78vh] w-auto max-w-[96vw] lg:max-w-7xl object-contain transition-transform duration-500 group-hover/photo:scale-[1.02]"
                      />
                    </a>

                    {/* Prominent Floating Instagram Reel Button directly on the picture */}
                    <a
                      href={activeModalProject.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4 z-30 inline-flex items-center gap-2.5 rounded-full bg-black/85 hover:bg-black pl-1.5 pr-4 py-1.5 sm:pl-2 sm:pr-5 sm:py-2 text-white backdrop-blur-xl border border-white/30 shadow-[0_15px_35px_rgba(0,0,0,0.85)] transition-all duration-300 hover:scale-105 hover:border-pink-500/70 cursor-pointer"
                      title="Watch Project Reel on Instagram"
                    >
                      <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] shadow-md shadow-pink-500/40 text-white shrink-0 group-hover/btn:rotate-6 transition-transform">
                        <InstagramIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
                      </div>
                      <div className="flex flex-col text-left leading-tight">
                        <span className="text-[9px] uppercase font-bold text-pink-400 tracking-wider">Instagram Reel</span>
                        <span className="text-white text-xs sm:text-[13px] font-bold flex items-center gap-1">
                          Watch Video
                          <ArrowUpRight className="h-3.5 w-3.5 text-white/80 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </span>
                      </div>
                    </a>
                  </div>
                ) : (
                  <img
                    key={activeImgIdx}
                    src={currentImages[activeImgIdx] || activeModalProject.image || "/hhupdate/home1.webp"}
                    alt={`${activeModalProject.name} photo ${activeImgIdx + 1}`}
                    className="relative z-10 max-h-[71vh] sm:max-h-[76vh] lg:max-h-[78vh] w-auto max-w-[96vw] lg:max-w-7xl object-contain rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] border border-white/20 transition-all duration-700 animate-in fade-in zoom-in-95 duration-500"
                  />
                )}

                {/* Left Clickable Half (Click to go Previous - Photos only) */}
                {!isVideoUrl(currentImages[activeImgIdx]) && currentImages.length > 1 && (
                  <div
                    onClick={handlePrev}
                    className="absolute inset-y-0 left-0 w-2/5 z-20 cursor-w-resize"
                    aria-label="Previous photo"
                  />
                )}

                {/* Right Clickable Half (Click to go Next - Photos only) */}
                {!isVideoUrl(currentImages[activeImgIdx]) && currentImages.length > 1 && (
                  <div
                    onClick={handleNext}
                    className="absolute inset-y-0 right-0 w-2/5 z-20 cursor-e-resize"
                    aria-label="Next photo"
                  />
                )}
              </div>

              {/* Prev / Next Circular Navigation Floating Chevrons (Desktop only; hidden on mobile for clean photo view) */}
              {currentImages.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 hidden sm:flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-black/75 hover:bg-brand text-white hover:text-deep border border-white/25 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.8)] transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer"
                    aria-label="Previous photo"
                    title="Previous (←)"
                  >
                    <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7 stroke-[2.5]" />
                  </button>

                  <button
                    onClick={handleNext}
                    className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 hidden sm:flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-black/75 hover:bg-brand text-white hover:text-deep border border-white/25 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.8)] transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer"
                    aria-label="Next photo"
                    title="Next (→)"
                  >
                    <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7 stroke-[2.5]" />
                  </button>
                </>
              )}
            </main>

            {/* Bottom Unified Floating Glass Dock: Thumbnails + WhatsApp CTA */}
            <footer className="relative z-20 shrink-0 w-full max-w-5xl mx-auto px-3 sm:px-6 pb-2.5 sm:pb-3.5 pt-1 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
              {/* Thumbnail Strip */}
              {currentImages.length > 1 ? (
                <div className="flex items-center gap-2 overflow-x-auto p-1.5 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/15 shadow-xl max-w-full sm:max-w-lg scrollbar-none">
                  {currentImages.map((imgUrl, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImgIdx(i)}
                      className={`group relative h-10 w-14 sm:h-12 sm:w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 cursor-pointer ${i === activeImgIdx
                        ? "border-brand ring-2 ring-brand/50 scale-105 shadow-md shadow-brand/30 opacity-100"
                        : "border-white/20 opacity-60 hover:opacity-100 hover:border-white/50"
                        }`}
                      aria-label={isVideoUrl(imgUrl) ? `Watch project video` : `View photo ${i + 1}`}
                    >
                      {isVideoUrl(imgUrl) ? (
                        <div className="relative h-full w-full bg-[#0a150c] flex items-center justify-center overflow-hidden">
                          <video
                            src={`${imgUrl}#t=0.1`}
                            className="h-full w-full object-cover opacity-60"
                            muted
                            preload="metadata"
                          />
                          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-0.5">
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-deep shadow-md">
                              <Play className="h-2.5 w-2.5 fill-deep text-deep ml-0.5" />
                            </div>
                            <span className="text-[7.5px] font-black uppercase tracking-wider text-brand leading-none">
                              {currentImages.filter(isVideoUrl).length > 1
                                ? `VIDEO ${currentImages.slice(0, i + 1).filter(isVideoUrl).length}`
                                : "VIDEO"}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <img
                          src={imgUrl}
                          alt={`Thumbnail ${i + 1}`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <div />
              )}

              {/* Action Buttons: WhatsApp CTA */}
              <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5 sm:gap-3">
                {/* Neat Enquire on WhatsApp CTA */}
                <a
                  href={`https://wa.me/${company.whatsapp}?text=Hello%20Danam%20Holdings,%20I%20am%20interested%20in%20a%20project%20similar%20to%20${encodeURIComponent(
                    activeModalProject.name
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative overflow-hidden inline-flex items-center rounded-full bg-black/90 hover:bg-black pl-1.5 pr-5 py-1.5 sm:pl-2 sm:pr-6 sm:py-2 shadow-2xl shadow-black/80 border border-white/20 hover:border-[#25D366]/60 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer select-none backdrop-blur-xl shrink-0"
                  aria-label="Enquire on WhatsApp"
                >
                  {/* Continuous Shimmer Beam Sweep */}
                  <div className="pointer-events-none absolute inset-0 -translate-x-[160%] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-btn-shimmer" />

                  {/* Left Circular Glowing Green WhatsApp Badge with Clean Official Vector Icon */}
                  <div className="relative z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#25D366] shadow-[0_0_14px_rgba(37,211,102,0.85)] ring-2 ring-[#25D366]/40 transition-transform duration-300 group-hover:scale-110 shrink-0">
                    <svg
                      className="h-4.5 w-4.5 sm:h-5 sm:w-5 fill-white shrink-0"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 1.67c2.2 0 4.26.86 5.82 2.42 1.56 1.56 2.41 3.63 2.41 5.83 0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.14l-.3-.18-3.12.82.83-3.04-.2-.32a8.196 8.196 0 01-1.25-4.38c0-4.54 3.7-8.24 8.24-8.24zm-3.51 3.66c-.16 0-.43.06-.66.31-.22.25-.85.84-.85 2.06 0 1.22.89 2.39 1.01 2.56.13.17 1.74 2.66 4.2 3.72.59.25 1.04.4 1.4.52.59.18 1.13.16 1.56.09.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28-.24-.13-1.45-.72-1.68-.8-.22-.09-.39-.13-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.1-.51.11-.12.25-.3.38-.44.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.13-.53-1.28-.73-1.76-.19-.47-.39-.4-.54-.41-.15-.01-.32-.02-.48-.02z" />
                    </svg>
                  </div>

                  {/* Vibrant Green WhatsApp Text */}
                  <span className="relative z-10 ml-2.5 sm:ml-3 text-xs sm:text-sm font-bold text-[#25D366] group-hover:text-emerald-300 transition-colors tracking-wide">
                    Enquire on WhatsApp
                  </span>
                </a>
              </div>
            </footer>
          </div>,
          document.body
        )}
    </div>
  );
}
