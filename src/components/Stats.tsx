import { useState, useEffect, useRef } from "react";
import {
  Award,
  Building2,
  ShieldCheck,
  Ruler,
  Warehouse,
  Users
} from "lucide-react";

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [years, setYears] = useState(0);
  const [projects, setProjects] = useState(0);
  const [constructionProjects, setConstructionProjects] = useState(0);
  const [constructedArea, setConstructedArea] = useState(0);
  const [infraArea, setInfraArea] = useState(0);
  const [clients, setClients] = useState(0);

  // Trigger dynamic count every time section enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        } else {
          setIsInView(false);
          setYears(0);
          setProjects(0);
          setConstructionProjects(0);
          setConstructedArea(0);
          setInfraArea(0);
          setClients(0);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Smooth count-up animation on enter
  useEffect(() => {
    if (!isInView) return;

    let step = 0;
    const totalSteps = 35;
    const intervalTime = 32;

    const timer = setInterval(() => {
      step++;
      const progress = step / totalSteps;
      setYears(Math.min(10, Math.round(progress * 10)));
      setProjects(Math.min(12, Math.round(progress * 12)));
      setConstructionProjects(Math.min(350, Math.round(progress * 350)));
      setConstructedArea(Math.min(150, Math.round(progress * 150)));
      setInfraArea(Math.min(3000, Math.round(progress * 3000)));
      setClients(Math.min(600, Math.round(progress * 600)));

      if (step >= totalSteps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isInView]);

  const stats = [
    {
      icon: Award,
      value: `${years}+`,
      title: "Years Experience",
    },
    {
      icon: Building2,
      value: `${projects}+`,
      title: "Corporate Projects",
    },
    {
      icon: ShieldCheck,
      value: `${constructionProjects}+`,
      title: "Project Construction",
    },
    {
      icon: Ruler,
      value: `${(constructedArea * 1000).toLocaleString("en-IN")}+`,
      title: "Constructed Area in Sq. Ft",
    },
    {
      icon: Warehouse,
      value: `${infraArea.toLocaleString("en-IN")}+`,
      title: "Our Infrastructure in Sq. Ft",
    },
    {
      icon: Users,
      value: `${clients}+`,
      title: "Satisfied Clients",
    },
  ];

  const row1Stats = stats.slice(0, 3);
  const row2Stats = stats.slice(3, 6);

  const renderCard = (s: typeof stats[0]) => {
    const Icon = s.icon;
    return (
      <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-brand/50 via-line to-brand-dark/30 hover:from-brand hover:via-leaf hover:to-brand-dark shadow-[0_3px_16px_rgba(16,34,8,0.06)] hover:shadow-[0_10px_28px_rgba(85,170,34,0.18)] transition-all duration-300 hover:-translate-y-1 cursor-default">
        {/* Inner Card Container with ample room for clear text */}
        <div className="relative flex h-full w-full items-center gap-3.5 sm:gap-4 rounded-[15px] bg-white px-4 py-3.5 sm:px-4.5 sm:py-4 overflow-hidden">
          {/* Subtle ambient lighting orb */}
          <div className="pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-full bg-brand/10 blur-lg group-hover:bg-brand/20 transition-all duration-300" />

          {/* Refined, crisp icon badge */}
          <div className="relative flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand via-leaf to-brand-dark text-white shadow-sm shadow-brand/25 ring-2 ring-brand/15 transition-all duration-300 group-hover:scale-105 group-hover:shadow-md group-hover:ring-brand/30">
            {/* Subtle gloss overlay */}
            <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-white/25 via-transparent to-black/10" />
            <Icon
              className="relative z-10 h-5.5 w-5.5 transition-transform duration-300 group-hover:scale-110"
              strokeWidth={2.2}
            />
          </div>

          {/* High-Contrast, Prominent Text (No Truncation) */}
          <div className="min-w-0 flex-1 relative z-10 flex flex-col justify-center">
            <div className="font-sans text-xl sm:text-2xl lg:text-[1.65rem] font-black tracking-tight text-deep leading-tight">
              {s.value}
            </div>
            <div className="mt-1 text-xs sm:text-[11.5px] lg:text-xs font-extrabold uppercase tracking-wide text-ink/90 leading-tight">
              {s.title}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div ref={containerRef} className="relative z-30 mt-4 sm:-mt-8 lg:-mt-10 overflow-hidden px-1">
      <div className="container-x">
        {/* ROW 1: Slides in Left-to-Right with Staggered Delay */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 lg:gap-4.5">
          {row1Stats.map((s, idx) => (
            <div
              key={s.title}
              className={`transition-all duration-1100 ease-out ${
                isInView
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-28 sm:-translate-x-44 pointer-events-none"
              }`}
              style={{
                transitionDelay: `${idx * 160}ms`,
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {renderCard(s)}
            </div>
          ))}
        </div>

        {/* ROW 2: Slides in Right-to-Left (Vice-Versa) with Staggered Delay */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 lg:gap-4.5 mt-3 sm:mt-3.5 lg:mt-4.5">
          {row2Stats.map((s, idx) => (
            <div
              key={s.title}
              className={`transition-all duration-1100 ease-out ${
                isInView
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-28 sm:translate-x-44 pointer-events-none"
              }`}
              style={{
                transitionDelay: `${120 + idx * 160}ms`,
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {renderCard(s)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
