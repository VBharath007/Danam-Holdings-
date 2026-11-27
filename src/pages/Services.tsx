import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Eyebrow from "../components/Eyebrow";
import ServiceCard from "../components/ServiceCard";
import FaqSection from "../components/FaqSection";
import CtaBand from "../components/CtaBand";
import usePageTitle from "../components/usePageTitle";
import { services } from "../data/company";

export default function Services() {
  usePageTitle("Our Services");
  const location = useLocation();
  const [activeSlug, setActiveSlug] = useState<string>("");

  useEffect(() => {
    const hash = location.hash.replace("#", "");
    if (hash) {
      setActiveSlug(hash);
      const scrollToTarget = () => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };

      scrollToTarget();
      const t1 = setTimeout(scrollToTarget, 150);
      const t2 = setTimeout(scrollToTarget, 400);

      // Keep highlight visible, then softly fade
      const clearTimer = setTimeout(() => {
        setActiveSlug("");
      }, 4500);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(clearTimer);
      };
    }
  }, [location.hash]);

  return (
    <>
      {/* Full-Image Hero Section for serviceherosection.webp */}
      <div className="relative w-full overflow-hidden bg-neutral-950">
        <div className="relative w-full h-[70vh] min-h-[380px] sm:h-auto sm:min-h-[500px] md:min-h-[520px] lg:min-h-[560px] flex items-start">
          <img
            src="/serviceherosection.webp"
            alt="Danam Holdings Services Engineering"
            className="absolute inset-0 h-full w-full object-cover object-[98%_center] sm:object-center"
          />

          {/* Cinematic overlay: darkened on left for text readability, transparent towards right so the helmet and right side stay bright & 100% visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/30 pointer-events-none" />

          {/* Text Content */}
          <div className="container-x relative z-10 w-full pt-14 sm:pt-20 md:pt-24 pb-20 sm:pb-36 md:pb-44 text-white">
            <div className="max-w-xl">
              <Eyebrow light>Core Expertise</Eyebrow>
              <h1 className="mt-2.5 sm:mt-3 text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white drop-shadow-md">
                Our Services
              </h1>
              <p className="mt-2 sm:mt-3 text-xs sm:text-base leading-relaxed text-white/95 drop-shadow-sm max-w-md sm:max-w-xl">
                Design, Construction, Interiors, Renovation &amp; Project Management — All Under One Roof.
              </p>
              <div className="mt-4 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/80">
                <Link to="/" className="hover:text-white transition-colors">Home</Link> &nbsp;/&nbsp; <span className="text-brand font-semibold">Our Services</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="section bg-tint">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard
              key={s.title}
              id={s.slug}
              index={i}
              title={s.title}
              desc={s.desc}
              items={s.items}
              isActive={activeSlug === s.slug}
            />
          ))}
        </div>
      </section>
      <FaqSection limit={8} />
      <CtaBand />
    </>
  );
}
