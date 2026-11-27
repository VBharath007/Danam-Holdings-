import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Building2, ClipboardCheck, MapPin } from "lucide-react";
import Eyebrow from "../components/Eyebrow";
import SectionHeading from "../components/SectionHeading";
import ProjectList from "../components/ProjectList";
import ClientGrid from "../components/ClientGrid";
import CtaBand from "../components/CtaBand";
import usePageTitle from "../components/usePageTitle";
import { company, ongoingProjects } from "../data/company";

export default function OurProjects() {
  usePageTitle("Our Projects");
  const location = useLocation();
  const [activeSlug, setActiveSlug] = useState("");

  useEffect(() => {
    const rawHash = location.hash.replace("#", "");
    if (rawHash) {
      setActiveSlug(rawHash);
      const scrollToTarget = () => {
        const el = document.getElementById(rawHash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };

      scrollToTarget();
      const t1 = setTimeout(scrollToTarget, 100);
      const t2 = setTimeout(scrollToTarget, 300);
      const t3 = setTimeout(scrollToTarget, 650);

      const clearTimer = setTimeout(() => {
        setActiveSlug("");
      }, 5500);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(clearTimer);
      };
    }
  }, [location.hash]);

  return (
    <>
      {/* Cinematic Full-Image Hero Section (60% screen height) */}
      <div className="relative w-full overflow-hidden bg-neutral-950">
        <div className="relative w-full h-[60vh] min-h-[420px] max-h-[620px] flex items-center">
          <img
            src="/ourprojectherosection.webp"
            alt="Danam Holdings Landmark Projects"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Cinematic subtle gradient overlay: darkened on left for text readability, clear on right for full villa showcase */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30 pointer-events-none" />

          {/* Text Content */}
          <div className="container-x relative z-10 w-full pt-20 sm:pt-24 pb-8 text-white">
            <div className="max-w-xl">
              <Eyebrow light>Our Projects</Eyebrow>
              <h1 className="mt-2.5 text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-white drop-shadow-md">
                Landmark Projects
              </h1>
              <p className="mt-2 max-w-lg text-xs sm:text-sm md:text-base leading-relaxed text-white/95 drop-shadow-sm">
                Transforming visions into reality through quality engineering, architectural perfection, and on-time delivery across Tamil Nadu.
              </p>
              <div className="mt-3.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/80">
                <Link to="/" className="hover:text-white transition-colors">Home</Link> &nbsp;/&nbsp; Our Projects
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 01. Completed Projects Portfolio */}
      <section id="completed-projects" className="section relative overflow-hidden bg-white scroll-mt-24 sm:scroll-mt-32">
        <div className="container-x relative z-10">
          <SectionHeading
            eyebrow="Featured Portfolio"
            title="10+ Completed Residential & Corporate Projects Across Tamil Nadu"
            sub="A curated showcase of our successfully completed residential, corporate and commercial projects."
          />
          <div className="mt-8">
            <ProjectList showFilters={false} highlightedSlug={activeSlug} />
          </div>
        </div>
      </section>

      {/* 02. Ongoing Projects Section (Active Sites Under Construction) */}
      <section id="ongoing-projects" className="section bg-white relative overflow-hidden border-t border-line/60 scroll-mt-24 sm:scroll-mt-32">
        <div className="container-x relative z-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-tint/60 px-3 py-1 text-xs font-bold text-brand-dark mb-2.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-brand animate-pulse" />
                <span>Active Sites Under Construction</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-deep tracking-tight">
                Ongoing Projects
              </h2>
              <p className="mt-2 text-xs sm:text-base text-mut max-w-xl">
                Current residential developments and bespoke homes actively under execution. Detailed site photographs will be updated as milestones complete.
              </p>
            </div>

            <div className="hidden sm:inline-flex items-center gap-2 rounded-2xl bg-tint/40 border border-brand/20 px-4 py-2.5 text-xs font-bold text-brand-dark shadow-2xs">
              <ClipboardCheck className="h-4 w-4 text-brand-dark" />
              <span>4 Ongoing Sites in Execution</span>
            </div>
          </div>

          {/* 4 Ongoing Project Cards - Matching Completed Projects UI Card exactly */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ongoingProjects.map((p) => {
              const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              const isHighlighted = activeSlug === slug;
              return (
                <article
                  key={p.name}
                  id={slug}
                  onClick={() => {
                    window.open(
                      `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
                        `Hello Danam Holdings, I would like to inquire about the ongoing project: ${p.name} in Madurai.`
                      )}`,
                      "_blank"
                    );
                  }}
                  className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b from-[#0e1d10] via-[#09150b] to-[#050c07] shadow-[0_15px_40px_-5px_rgba(0,0,0,0.45)] transition-all duration-500 hover:-translate-y-2 hover:border-brand/50 hover:shadow-[0_25px_50px_rgba(45,89,17,0.35)] scroll-mt-28 sm:scroll-mt-36 ${
                    isHighlighted ? "ring-4 ring-brand shadow-[0_0_35px_rgba(85,170,34,0.7)] scale-[1.02]" : ""
                  }`}
                >
                {/* Top Image Container - Matching Completed Project Card */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-neutral-900">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative h-full w-full bg-gradient-to-br from-[#122415] via-[#0c180e] to-[#050c07] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                      {/* Subtle Architectural Blueprint Grid */}
                      <div
                        className="absolute inset-0 opacity-20 pointer-events-none"
                        style={{
                          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(85, 170, 34, 0.35) 1px, transparent 0)`,
                          backgroundSize: "20px 20px",
                        }}
                      />
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-brand/30 text-brand backdrop-blur-md shadow-inner transition-transform duration-500 group-hover:scale-110">
                        <Building2 className="h-7 w-7 stroke-[1.8]" />
                      </div>
                      <span className="relative z-10 mt-3 text-[11px] font-semibold tracking-wider text-emerald-300/70 uppercase">
                        Site Photos Soon
                      </span>
                    </div>
                  )}

                  {/* Top Left Badge: In Progress */}
                  <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-2.5 py-1 sm:px-3 text-[11px] sm:text-xs font-semibold text-white shadow-md backdrop-blur-md transition-transform group-hover:scale-105">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>In Progress</span>
                  </div>

                  {/* Floating Top Right Frosted Dark Glass Arrow Button */}
                  <div className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-brand group-hover:bg-brand group-hover:text-deep group-hover:shadow-lg">
                    <ArrowUpRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  {/* Minimal Seam Gradient */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t from-[#0e1d10] to-transparent opacity-85" />
                </div>

                {/* Card Body */}
                <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    {/* Clean Location Eyebrow */}
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium backdrop-blur-md">
                      <MapPin className="h-3.5 w-3.5 text-brand shrink-0" />
                      <span className="text-white/90">{p.location || "Madurai"}</span>
                    </div>

                    {/* Title in Elegant Serif White */}
                    <h3 className="mt-2.5 sm:mt-3 font-serif text-xl sm:text-2xl font-bold leading-tight text-white transition-colors duration-300 group-hover:text-brand">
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
        </div>
      </section>

      <section className="section bg-tint">
        <div className="container-x"><SectionHeading eyebrow="Our Brand Clients" title="Trusted by respected names" /><ClientGrid /></div>
      </section>
      <CtaBand />
    </>
  );
}
