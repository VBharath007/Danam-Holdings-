import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Eyebrow from "../components/Eyebrow";
import SectionHeading from "../components/SectionHeading";
import CtaBand from "../components/CtaBand";
import usePageTitle from "../components/usePageTitle";
import { forums, team } from "../data/company";
import {
  Compass,
  Target,
  Eye,
  HardHat,
  FileCheck2,
  Layers,
  KeyRound,
  Building2,
  ShieldCheck,
  Boxes,
  Award,
  Ruler,
  Warehouse,
  Users
} from "lucide-react";

const initials = (n: string) =>
  n
    .replace("R. ", "R ")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export default function AboutUs() {
  usePageTitle("About Us");

  // Dynamic Animated Stats for About Page (Staggered one-by-one count up)
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsInView, setStatsInView] = useState(false);
  const [countYears, setCountYears] = useState(0);
  const [countCorporate, setCountCorporate] = useState(0);
  const [countConstruction, setCountConstruction] = useState(0);
  const [countArea, setCountArea] = useState(0);
  const [countInfra, setCountInfra] = useState(0);
  const [countClients, setCountClients] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
        } else {
          setStatsInView(false);
          setCountYears(0);
          setCountCorporate(0);
          setCountConstruction(0);
          setCountArea(0);
          setCountInfra(0);
          setCountClients(0);
        }
      },
      { threshold: 0.15 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!statsInView) return;

    let step = 0;
    const totalSteps = 35;
    const timer = setInterval(() => {
      step++;
      const progress = step / totalSteps;
      const ease = 1 - Math.pow(1 - progress, 3); // Cubic ease-out

      setCountYears(Math.min(10, Math.round(ease * 10)));
      setCountCorporate(Math.min(12, Math.round(ease * 12)));
      setCountConstruction(Math.min(350, Math.round(ease * 350)));
      setCountArea(Math.min(150000, Math.round(ease * 150000)));
      setCountInfra(Math.min(3000, Math.round(ease * 3000)));
      setCountClients(Math.min(600, Math.round(ease * 600)));

      if (step >= totalSteps) {
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [statsInView]);

  const aboutStats = [
    {
      id: "years",
      icon: Award,
      value: `${countYears}+`,
      unit: "",
      label: "Years Experience"
    },
    {
      id: "corporate",
      icon: Building2,
      value: `${countCorporate}+`,
      unit: "",
      label: "Corporate Projects"
    },
    {
      id: "construction",
      icon: HardHat,
      value: `${countConstruction}+`,
      unit: "",
      label: "Project Construction"
    },
    {
      id: "area",
      icon: Ruler,
      value: `${countArea.toLocaleString("en-IN")}+`,
      unit: "",
      label: "Constructed Area",
      sub: "in Sq. Ft"
    },
    {
      id: "infra",
      icon: Warehouse,
      value: `${countInfra.toLocaleString("en-IN")}+`,
      unit: "",
      label: "Our Infrastructure",
      sub: "in Sq. Ft"
    },
    {
      id: "clients",
      icon: Users,
      value: `${countClients}+`,
      unit: "",
      label: "Satisfied Clients"
    }
  ];

  // Dynamic 3D Architectural Showcase Slides (dr.webp, dr2.webp, slide1.webp & TA Farm House)
  const showcaseSlides = [
    {
      src: "/dr.webp",
      alt: "Doctor Rickesh Farm House Architecture - Danam Holdings",
      tag: "Modern Elevation",
      title: "Doctor Rickesh Farm House"
    },
    {
      src: "/dr2.webp",
      alt: "Doctor Rickesh Farm House Architecture 2 - Danam Holdings",
      tag: "Modern Elevation",
      title: "Doctor Rickesh Farm House Elevation"
    },
    {
      src: "/slide1.webp",
      alt: "Turnkey EPC Villa & Premium Architecture - Danam Holdings",
      tag: "Turnkey EPC Villa",
      title: "Luxury Residential Architecture & Engineering"
    },
    {
      src: "/projects/PEACOCK CROSSINGS FARM HOUSE/TA Farm House - 004.webp",
      alt: "Peacock Crossings Farm House Landmark Architecture",
      tag: "Landmark Project",
      title: "Peacock Crossings Farm House"
    },
    {
      src: "/projects/PEACOCK CROSSINGS FARM HOUSE/TA Farm House - 003.webp",
      alt: "Peacock Crossings Farm House Landmark Construction",
      tag: "Landmark Project",
      title: "Peacock Crossings Farm House"
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % showcaseSlides.length);
    }, 3800);
    return () => clearInterval(slideTimer);
  }, [showcaseSlides.length]);

  const workflowSteps = [
    {
      step: "01",
      icon: Layers,
      title: "Soil & Structural Feasibility",
      desc: "Topographical surveys, soil bearing capacity (SBC) tests, and architectural feasibility before breaking ground."
    },
    {
      step: "02",
      icon: FileCheck2,
      title: "3D Visualization & Itemized BOQ",
      desc: "Detailed structural drawings, 3D elevation renders, and transparent line-item quantity billing with zero hidden costs."
    },
    {
      step: "03",
      icon: HardHat,
      title: "IS-Code Standard Construction",
      desc: "Certified Fe550D TMT steel, lab-tested concrete cube testing, and daily site supervision by senior civil engineers."
    },
    {
      step: "04",
      icon: KeyRound,
      title: "Turnkey Finishing & Handover",
      desc: "Snag-free final inspection, MEP certification, exterior landscape completion, and official keys handover."
    }
  ];

  return (
    <>
      {/* 01. Cinematic Full-Image Hero Section (60% screen height) */}
      <div className="relative w-full overflow-hidden bg-neutral-950">
        <div className="relative w-full h-[60vh] min-h-[420px] max-h-[620px] flex items-center">
          <img
            src="/abouthero.webp"
            alt="About Danam Holdings - Civil Engineering & Construction"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Cinematic subtle gradient overlay: darkened on left for text readability, clear on right for full villa architecture showcase */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30 pointer-events-none" />

          {/* Text Content */}
          <div className="container-x relative z-10 w-full pt-20 sm:pt-24 pb-8 text-white">
            <div className="max-w-xl">
              <Eyebrow light>About Us</Eyebrow>
              <h1 className="mt-2.5 text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-white drop-shadow-md">
                About Danam Holdings
              </h1>
              <p className="mt-2 max-w-lg text-xs sm:text-sm md:text-base leading-relaxed text-white/95 drop-shadow-sm">
                A premier civil engineering &amp; turnkey EPC construction company built on structural integrity, cost transparency, and on-time delivery across Madurai.
              </p>
              <div className="mt-3.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/80">
                <Link to="/" className="hover:text-white transition-colors">Home</Link> &nbsp;/&nbsp; About Us
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 02. Our Background & Engineering Heritage (Company Story) */}
      <section className="section relative overflow-hidden bg-gradient-to-b from-stone-50/70 via-white to-stone-50/30">
        {/* Decorative architectural background ambient accents */}
        <div className="absolute top-1/4 right-0 -mr-24 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-0 -ml-24 h-80 w-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

        <div className="container-x relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column (6 cols): Narrative & Animated Stats */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Background"
                title="Building Better Spaces. Creating Lasting Value."
              />

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-mut">
                <strong className="text-deep font-bold">DANAM HOLDINGS</strong> provides complete construction and project management solutions, bringing together design, construction, renovation and professional consultancy under one roof.
              </p>

              {/* Dynamic Animated Metrics - Responsive 2-Col Mobile / 3-Col Desktop Grid with Equal-Height Alignment */}
              <div ref={statsRef} className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 items-stretch">
                {aboutStats.map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={s.id}
                      style={{ transitionDelay: `${idx * 75}ms` }}
                      className={`group relative flex flex-col justify-between h-full min-h-[92px] sm:min-h-[96px] rounded-xl sm:rounded-2xl border border-line/80 bg-white/95 p-2.5 sm:p-3 shadow-2xs hover:shadow-xs hover:border-brand/40 transition-all duration-500 cursor-default ${
                        statsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                      }`}
                    >
                      {/* Top Row: Icon badge + Bold Counter (Always top-aligned across all cards) */}
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg bg-tint text-brand-dark group-hover:bg-brand-dark group-hover:text-white transition-colors duration-300">
                          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.2]" />
                        </div>
                        <div className="flex items-baseline font-sans text-sm sm:text-base lg:text-lg font-black text-brand-dark tracking-tight leading-none">
                          <span>{s.value}</span>
                        </div>
                      </div>

                      {/* Bottom Row: Clean Label + Subtitle (Always bottom-anchored across all cards) */}
                      <div className="mt-auto pt-1.5 flex flex-col justify-end">
                        <div className="text-[11px] sm:text-xs font-semibold text-mut leading-tight">
                          {s.label}
                        </div>
                        {"sub" in s && s.sub && (
                          <div className="text-[10px] sm:text-[10.5px] font-semibold text-brand-dark/85 leading-tight mt-0.5 whitespace-nowrap">
                            {s.sub}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column (6 cols - Enlarged Showcase): Dynamic 3D Architectural Showcase Slider */}
            <div className="lg:col-span-6 flex justify-center [perspective:1000px]">
              <div className="relative w-full max-w-xl">
                {/* Architectural Grid / Frame Accent - snug 14px frame directly hugging the enlarged slider */}
                <div className="absolute -inset-3 sm:-inset-4 rounded-[2.2rem] border-2 border-dashed border-stone-300/80 pointer-events-none hidden sm:block" />

                {/* 3D Showcase Frame with Alternating Slide Transitions (Unzoomed 4:3 Aspect Ratio) */}
                <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-line/80 bg-stone-900 shadow-2xl transition-all duration-500 hover:shadow-[0_20px_50px_rgba(45,89,17,0.25)] aspect-[4/3] w-full transform-gpu">
                  {showcaseSlides.map((slide, sIdx) => {
                    const isActive = sIdx === activeSlide;
                    return (
                      <div
                        key={slide.src}
                        className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out transform-gpu ${isActive
                          ? "opacity-100 translate-x-0 rotate-0 z-10"
                          : "opacity-0 translate-x-6 z-0 pointer-events-none"
                          }`}
                      >
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />

                        {/* Subtle Bottom Gradient Overlay for Dots */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                      </div>
                    );
                  })}

                  {/* Slider Dots */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                    {showcaseSlides.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={() => setActiveSlide(dotIdx)}
                        aria-label={`Show slide ${dotIdx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${dotIdx === activeSlide
                          ? "w-6 bg-brand shadow-xs"
                          : "w-2 bg-white/50 hover:bg-white"
                          }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Core Pillars / Solutions - Full-width 5-column balanced cards row */}
          <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-line/70">
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              <div className="group rounded-2xl border border-line/80 bg-white p-3.5 sm:p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xs">
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-tint text-brand-dark group-hover:bg-brand-dark group-hover:text-white transition-colors">
                  <Building2 className="h-4 w-4" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-deep leading-snug">Complete Construction</h4>
                <p className="mt-1 text-[11.5px] text-mut leading-relaxed">
                  From initial planning to final handover.
                </p>
              </div>

              <div className="group rounded-2xl border border-line/80 bg-white p-3.5 sm:p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xs">
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <HardHat className="h-4 w-4" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-deep leading-snug">Project Management</h4>
                <p className="mt-1 text-[11.5px] text-mut leading-relaxed">
                  Coordinating timeline &amp; precision at every stage.
                </p>
              </div>

              <div className="group rounded-2xl border border-line/80 bg-white p-3.5 sm:p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xs">
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-tint text-brand-dark group-hover:bg-brand-dark group-hover:text-white transition-colors">
                  <Compass className="h-4 w-4" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-deep leading-snug">Design &amp; Interiors</h4>
                <p className="mt-1 text-[11.5px] text-mut leading-relaxed">
                  Creating functional, thoughtfully designed spaces.
                </p>
              </div>

              <div className="group rounded-2xl border border-line/80 bg-white p-3.5 sm:p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xs">
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Boxes className="h-4 w-4" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-deep leading-snug">Material Supply</h4>
                <p className="mt-1 text-[11.5px] text-mut leading-relaxed">
                  Direct supply of dependable construction materials.
                </p>
              </div>

              <div className="group rounded-2xl border border-line/80 bg-white p-3.5 sm:p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xs sm:col-span-2 md:col-span-1 lg:col-span-1">
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-tint text-brand-dark group-hover:bg-brand-dark group-hover:text-white transition-colors">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-deep leading-snug">Quality Execution</h4>
                <p className="mt-1 text-[11.5px] text-mut leading-relaxed">
                  Clear communication &amp; zero compromise standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Board of Directors & Management (Executive Dark Contrast) */}
      <section className="section bg-[#0e1d16] relative overflow-hidden">
        {/* Subtle radial ambient warmth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="container-x relative z-10">
          <SectionHeading
            eyebrow="Our Leadership"
            title="Board of Directors & Management"
            light
            center
          />

          <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((p) => (
              <div
                key={p.name}
                className="group relative flex flex-col items-center rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.05] p-4 sm:p-5 lg:p-5.5 text-center backdrop-blur-sm shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/50 hover:bg-white/[0.09] hover:shadow-2xl"
              >
                {/* Modern Avatar with photo or initials - Enlarged Portrait Card */}
                {p.image ? (
                  <div className="mb-4 sm:mb-5 relative w-full max-w-[260px] sm:max-w-[280px] lg:max-w-[290px] aspect-[4/5.1] overflow-hidden rounded-2xl border-2 border-amber-400/60 bg-white/95 shadow-xl shadow-black/40 ring-4 ring-amber-400/10 transition-all duration-300 group-hover:scale-[1.03] group-hover:border-amber-400 group-hover:ring-amber-400/25">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className={`h-full w-full object-cover ${p.name === "R. Elangovan" ? "object-top" : "object-center"
                        }`}
                    />
                  </div>
                ) : (
                  <div className="mb-4 sm:mb-5 flex w-full max-w-[260px] sm:max-w-[280px] lg:max-w-[290px] aspect-[4/5.1] items-center justify-center rounded-2xl border-2 border-dashed border-amber-400/50 bg-amber-400/10 shadow-inner transition-all duration-300 group-hover:scale-[1.03] group-hover:bg-amber-400/20 group-hover:border-amber-400">
                    <span className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl bg-amber-400/20 border border-amber-400/40 shadow-sm text-3xl sm:text-4xl font-black text-amber-300 tracking-wider">
                      {initials(p.name)}
                    </span>
                  </div>
                )}

                {/* Name */}
                <h4 className="text-base sm:text-lg font-bold text-white transition-colors group-hover:text-amber-300">
                  {p.name}
                </h4>

                {/* Role Title */}
                <p className="mt-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-amber-400">
                  {p.role}
                </p>

                {/* Focus / Leadership Area */}
                {p.focus && (
                  <p className="mt-2.5 sm:mt-3 text-xs leading-relaxed text-emerald-100/70">
                    {p.focus}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Our Vision & Mission Cards - Based on Client Executive Graphic */}
      <section className="section bg-gradient-to-b from-stone-50/60 via-white to-stone-50/40 relative overflow-hidden">
        <div className="container-x">
          {/* Header Title Matching Client Graphic */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 sm:w-16 bg-amber-700/40" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-amber-900/80">
                Company Vision &amp; Mission
              </span>
              <span className="h-px w-10 sm:w-16 bg-amber-700/40" />
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2.5rem] font-serif font-black tracking-tight text-deep leading-tight">
              A VISION TO CREATE VALUE.
              <span className="block mt-1 sm:mt-2 text-amber-800 font-serif">
                A COMMITMENT TO TRANSFORM ASSETS.
              </span>
            </h2>

            {/* Subtle Golden Diamond Divider */}
            <div className="mx-auto mt-3.5 sm:mt-4 flex items-center justify-center gap-2">
              <span className="h-[1.5px] w-12 sm:w-16 bg-gradient-to-r from-transparent via-amber-600/70 to-amber-700" />
              <span className="h-1.5 w-1.5 rotate-45 rounded-xs bg-amber-600" />
              <span className="h-[1.5px] w-12 sm:w-16 bg-gradient-to-l from-transparent via-amber-600/70 to-amber-700" />
            </div>
          </div>

          {/* Dual Cards Grid */}
          <div className="mt-10 sm:mt-12 grid gap-6 lg:grid-cols-2 max-w-6xl mx-auto items-stretch">
            {/* 01. OUR VISION CARD (Ivory & Gold with Skyline Arch Cutout) */}
            <div className="group relative overflow-hidden rounded-[32px] border border-[#e8dfcf] bg-[#fdfcf9] p-6 sm:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-xl flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* Left Text */}
                <div className="sm:col-span-7 flex flex-col justify-center">
                  <div className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#ebdcc6] border border-[#d6be96] text-[#8e6129] shadow-sm mb-4 transition-transform duration-300 group-hover:scale-105">
                    <Eye className="h-6 w-6 stroke-[2.2]" />
                  </div>

                  <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#8e6129]/90 mb-1">
                    Our
                  </span>

                  <h3 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-[#16271c] leading-none">
                    VISION
                  </h3>

                  <h4 className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#9b6c33]">
                    A Vision to Create Value.
                  </h4>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#59554d]">
                    To be a trusted and forward-thinking organization that creates sustainable value through strategic investments, intelligent asset management, and long-term growth.
                  </p>
                </div>

                {/* Right Semi-Circular Arch Cutout */}
                <div className="sm:col-span-5 relative flex items-center justify-center sm:justify-end mt-4 sm:mt-0">
                  {/* Decorative golden arc with accent dots */}
                  <div className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 h-[92%] w-[96%] rounded-l-full border border-amber-600/35 hidden sm:block">
                    <span className="absolute -top-1 left-4 h-2 w-2 rounded-full bg-amber-600 shadow-xs" />
                    <span className="absolute -bottom-1 left-4 h-2 w-2 rounded-full bg-amber-600 shadow-xs" />
                  </div>

                  <div className="relative w-full max-w-[260px] sm:max-w-none h-44 sm:h-64 sm:w-48 md:w-56 rounded-2xl sm:rounded-l-full sm:rounded-r-none overflow-hidden border-[3px] border-white shadow-xl bg-white flex items-center justify-center p-4 sm:p-5">
                    <img
                      src="/brand.webp"
                      alt="Danam Holdings Brand"
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 02. OUR MISSION CARD (Deep Navy & Gold with Luxury Villa Arch Cutout) */}
            <div className="group relative overflow-hidden rounded-[32px] border border-slate-800 bg-[#12202c] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.25)] transition-all duration-300 hover:shadow-2xl text-white flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* Left Text */}
                <div className="sm:col-span-7 flex flex-col justify-center">
                  <div className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-400 shadow-sm mb-4 transition-transform duration-300 group-hover:scale-105">
                    <Target className="h-6 w-6 stroke-[2.2]" />
                  </div>

                  <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-amber-400/90 mb-1">
                    Our
                  </span>

                  <h3 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-white leading-none">
                    MISSION
                  </h3>

                  <h4 className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400">
                    A Commitment to Transform Assets.
                  </h4>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                    To actively transform assets into vibrant, high-value opportunities through innovation, integrity, and responsible growth, contributing to stronger communities and a better tomorrow.
                  </p>
                </div>

                {/* Right Semi-Circular Arch Cutout */}
                <div className="sm:col-span-5 relative flex items-center justify-center sm:justify-end mt-4 sm:mt-0">
                  {/* Decorative golden arc with accent dots */}
                  <div className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 h-[92%] w-[96%] rounded-l-full border border-amber-400/35 hidden sm:block">
                    <span className="absolute -top-1 left-4 h-2 w-2 rounded-full bg-amber-400 shadow-xs" />
                    <span className="absolute -bottom-1 left-4 h-2 w-2 rounded-full bg-amber-400 shadow-xs" />
                  </div>

                  <div className="relative w-full aspect-[16/9] sm:aspect-auto sm:h-64 sm:w-48 md:w-56 rounded-2xl sm:rounded-l-full sm:rounded-r-none overflow-hidden border-[3px] border-white/20 shadow-xl">
                    <img
                      src="/projects/GOVINDH PRAKASH RESIDENCE/HDFC Govind - 002.webp"
                      alt="Govindh Prakash Residence - Danam Holdings"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Our Engineering Workflow (Feasibility → Design & BOQ → Construction → Handover) */}
      <section className="section bg-tint">
        <div className="container-x">
          <SectionHeading
            eyebrow="How We Deliver"
            title="Our 4-Step Engineering Workflow"
            sub="A systematic, milestone-driven construction process that ensures zero guesswork."
            center
          />

          <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((w) => {
              const StepIcon = w.icon;
              return (
                <div
                  key={w.step}
                  className="group relative rounded-2xl sm:rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black tracking-widest text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                      STEP {w.step}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-tint text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white">
                      <StepIcon className="h-5 w-5" />
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-deep mb-2">{w.title}</h4>
                  <p className="text-xs sm:text-[13px] text-mut leading-relaxed">{w.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06. Industry & Business Forum Memberships (JCI, BNI, YI, Rotary) */}
      <section className="section bg-tint/40">
        <div className="container-x text-center">
          <SectionHeading
            eyebrow="Affiliations"
            title="Industry & Business Forum Memberships"
            sub="Active members of prestigious business, youth, and engineering associations."
            center
          />
          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6 max-w-5xl mx-auto">
            {forums.map((f) => (
              <div
                key={f.name}
                className="group relative flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-line bg-white p-3.5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
              >
                <div className="flex h-14 sm:h-20 w-full items-center justify-center p-1 sm:p-2 mb-2 sm:mb-3">
                  <img
                    src={f.logo}
                    alt={f.fullName || f.name}
                    loading="lazy"
                    className="max-h-10 sm:max-h-14 max-w-[80%] sm:max-w-[130px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h4 className="text-xs sm:text-base font-bold text-deep transition-colors group-hover:text-brand-dark">
                  {f.name}
                </h4>
                <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-mut font-medium text-center leading-tight line-clamp-2">
                  {f.fullName}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07. Final CTA – Start Your Project */}
      <CtaBand />
    </>
  );
}
