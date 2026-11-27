import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Download,
  ChevronDown,
  ChevronRight,
  Building2,
  HardHat,
  Compass,
  Wrench,
  Paintbrush,
  ShieldCheck,
  CheckCircle2,
  ClipboardCheck,
  Home,
} from "lucide-react";
import { navLinks, company, projects, ongoingProjects } from "../data/company";
import Logo from "./Logo";

const serviceNavItems = [
  {
    title: "Civil Construction",
    slug: "civil-construction",
    icon: Building2,
  },
  {
    title: "Structural Works",
    slug: "structural-works",
    icon: HardHat,
  },
  {
    title: "Architectural & Design Services",
    slug: "architectural-design",
    icon: Compass,
  },
  {
    title: "Repair, Renovation & Maintenance",
    slug: "repair-renovation",
    icon: Wrench,
  },
  {
    title: "Interior & Finishing Works",
    slug: "interior-finishing",
    icon: Paintbrush,
  },
  {
    title: "Project Management & Consultancy",
    slug: "project-management",
    icon: ShieldCheck,
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [mobileCompletedOpen, setMobileCompletedOpen] = useState(false);
  const [mobileOngoingOpen, setMobileOngoingOpen] = useState(false);
  const [desktopActiveProjectCategory, setDesktopActiveProjectCategory] = useState<"completed" | "ongoing" | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    setMobileServicesOpen(false);
    setMobileProjectsOpen(false);
    setMobileCompletedOpen(false);
    setMobileOngoingOpen(false);
    setDesktopActiveProjectCategory(null);
  }, [pathname]);

  const handleServiceSelect = (slug: string) => {
    setOpen(false);
    if (pathname === "/services") {
      const el = document.getElementById(slug);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const handleProjectSelect = (slug: string) => {
    setOpen(false);
    setDesktopActiveProjectCategory(null);
    if (pathname === "/our-projects") {
      const el = document.getElementById(slug);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleProjectItemSelect = (projectName: string) => {
    setOpen(false);
    setDesktopActiveProjectCategory(null);
    const slugId = projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    window.location.hash = slugId;
    const el = document.getElementById(slugId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleBrochureDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      const res = await fetch("/danam-holdings-brochure.pdf", { method: "HEAD" });
      if (res.ok && res.headers.get("content-type")?.includes("pdf")) {
        // File exists, let native download proceed
        return;
      }
    } catch {
      // Ignore network errors and continue to fallback
    }

    // Brochure file not yet uploaded by user
    e.preventDefault();
    setToastMsg("Brochure will be available for download shortly! For instant plans & portfolio, connect with us directly on WhatsApp.");
    setTimeout(() => setToastMsg(null), 5000);
  };

  return (
    <>
      <header className="absolute top-0 inset-x-0 w-full z-50 bg-gradient-to-b from-black/75 via-black/25 to-transparent">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-6">
          {/* 1. Left: Brand Logo (Light mode for transparent dark hero) */}
          <div className="flex items-center shrink-0">
            <Logo light={true} />
          </div>

          {/* 2. Center: Desktop Nav (With interactive Services Mega-Dropdown) */}
          <nav className="hidden items-center gap-2 lg:flex" aria-label="Main">
            {navLinks.map((l) => {
              if (l.to === "/our-projects") {
                return (
                  <div key={l.to} className="relative group/projects">
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        `relative flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-bold tracking-wide transition-all duration-150 cursor-pointer select-none active:scale-95 ${isActive
                          ? "bg-gradient-to-r from-brand to-brand-dark text-white shadow-md shadow-brand/30 -translate-y-0.5"
                          : "text-white/90 hover:text-white hover:bg-white/10"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{l.label}</span>
                          <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover/projects:rotate-180" />
                          {/* Glowing active underline pill */}
                          {isActive && (
                            <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-5 rounded-full bg-brand shadow-[0_0_8px_rgba(85,170,34,0.9)]" />
                          )}
                        </>
                      )}
                    </NavLink>

                    {/* Projects Dropdown with Sub-Dropdowns for Completed & Ongoing Projects */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 opacity-0 invisible -translate-y-2 pointer-events-none group-hover/projects:opacity-100 group-hover/projects:visible group-hover/projects:translate-y-0 group-hover/projects:pointer-events-auto transition-all duration-200 w-64 sm:w-72">
                      <div className="rounded-2xl border border-line/80 bg-white/98 p-1.5 shadow-2xl backdrop-blur-2xl ring-1 ring-black/5">
                        <div className="flex flex-col gap-1">

                          {/* 1. Completed Projects Item + Flyout Submenu */}
                          <div
                            className="relative group/completed"
                            onMouseEnter={() => setDesktopActiveProjectCategory("completed")}
                          >
                            <div
                              onClick={(e) => {
                                e.stopPropagation();
                                setDesktopActiveProjectCategory(desktopActiveProjectCategory === "completed" ? null : "completed");
                              }}
                              className={`group/item flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-150 cursor-pointer select-none ${
                                desktopActiveProjectCategory === "completed" ? "bg-tint text-brand-dark" : "hover:bg-tint hover:text-brand-dark"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-tint text-brand-dark group-hover/item:bg-brand-dark group-hover/item:text-white transition-colors duration-150">
                                  <CheckCircle2 className="h-4 w-4 stroke-[2.2]" />
                                </div>
                                <div className="flex flex-col text-left">
                                  <span className="text-xs sm:text-[13px] font-bold text-deep group-hover/item:text-brand-dark transition-colors truncate">
                                    Completed Projects
                                  </span>
                                  <span className="text-[10px] font-semibold text-mut leading-tight">
                                    10 Delivered
                                  </span>
                                </div>
                              </div>
                              <ChevronRight className="h-4 w-4 text-mut/50 group-hover/item:text-brand-dark group-hover/item:translate-x-0.5 transition-all shrink-0 ml-2" />
                            </div>

                            {/* Submenu Flyout for Completed Projects */}
                            <div
                              className={`absolute left-full top-0 ml-1.5 w-72 sm:w-80 transition-all duration-200 z-50 before:absolute before:-left-3 before:top-0 before:w-4 before:h-full before:content-[''] ${
                                desktopActiveProjectCategory === "completed"
                                  ? "opacity-100 visible translate-x-0 pointer-events-auto"
                                  : "opacity-0 invisible -translate-x-2 pointer-events-none group-hover/completed:opacity-100 group-hover/completed:visible group-hover/completed:translate-x-0 group-hover/completed:pointer-events-auto"
                              }`}
                            >
                              <div className="rounded-2xl border border-line/80 bg-white/98 p-2 shadow-2xl backdrop-blur-2xl ring-1 ring-black/5 max-h-[460px] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#55aa2240_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-brand/35 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-brand/60">
                                <div className="px-2.5 py-1.5 border-b border-line/60 mb-1 flex items-center justify-between">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-mut">10 Completed Projects</span>
                                  <Link
                                    to="/our-projects#completed-projects"
                                    onClick={() => { setDesktopActiveProjectCategory(null); handleProjectSelect("completed-projects"); }}
                                    className="text-[10px] font-bold text-brand hover:text-brand-dark hover:underline transition-colors"
                                  >
                                    View All &rarr;
                                  </Link>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                  {projects.map((proj) => {
                                    const slug = proj.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                                    return (
                                      <Link
                                        key={proj.name}
                                        to={`/our-projects#${slug}`}
                                        onClick={() => handleProjectItemSelect(proj.name)}
                                        className="group/proj flex items-center justify-between rounded-xl p-2 hover:bg-tint transition-all text-left"
                                      >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                          <img
                                            src={proj.image || "/hhupdate/home1.webp"}
                                            alt={proj.name}
                                            className="h-8 w-8 rounded-lg object-cover shrink-0 border border-line/60"
                                          />
                                          <div className="flex flex-col min-w-0">
                                            <span className="text-xs font-bold text-deep truncate group-hover/proj:text-brand-dark transition-colors">
                                              {proj.name}
                                            </span>
                                            <span className="text-[10px] text-mut truncate">
                                              {proj.location}
                                            </span>
                                          </div>
                                        </div>
                                        <ArrowRight className="h-3 w-3 text-mut/40 opacity-0 group-hover/proj:opacity-100 group-hover/proj:text-brand-dark group-hover/proj:translate-x-0.5 shrink-0 ml-1.5 transition-all" />
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* 2. Ongoing Projects Item + Flyout Submenu */}
                          <div
                            className="relative group/ongoing"
                            onMouseEnter={() => setDesktopActiveProjectCategory("ongoing")}
                          >
                            <div
                              onClick={(e) => {
                                e.stopPropagation();
                                setDesktopActiveProjectCategory(desktopActiveProjectCategory === "ongoing" ? null : "ongoing");
                              }}
                              className={`group/item flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-150 cursor-pointer select-none ${
                                desktopActiveProjectCategory === "ongoing" ? "bg-tint text-brand-dark" : "hover:bg-tint hover:text-brand-dark"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-tint text-brand-dark group-hover/item:bg-brand-dark group-hover/item:text-white transition-colors duration-150">
                                  <ClipboardCheck className="h-4 w-4 stroke-[2.2]" />
                                </div>
                                <div className="flex flex-col text-left">
                                  <span className="text-xs sm:text-[13px] font-bold text-deep group-hover/item:text-brand-dark transition-colors truncate">
                                    Ongoing Projects
                                  </span>
                                  <span className="text-[10px] font-semibold text-mut leading-tight">
                                    4 Active Sites
                                  </span>
                                </div>
                              </div>
                              <ChevronRight className="h-4 w-4 text-mut/50 group-hover/item:text-brand-dark group-hover/item:translate-x-0.5 transition-all shrink-0 ml-2" />
                            </div>

                            {/* Submenu Flyout for Ongoing Projects */}
                            <div
                              className={`absolute left-full top-0 ml-1.5 w-72 sm:w-80 transition-all duration-200 z-50 before:absolute before:-left-3 before:top-0 before:w-4 before:h-full before:content-[''] ${
                                desktopActiveProjectCategory === "ongoing"
                                  ? "opacity-100 visible translate-x-0 pointer-events-auto"
                                  : "opacity-0 invisible -translate-x-2 pointer-events-none group-hover/ongoing:opacity-100 group-hover/ongoing:visible group-hover/ongoing:translate-x-0 group-hover/ongoing:pointer-events-auto"
                              }`}
                            >
                              <div className="rounded-2xl border border-line/80 bg-white/98 p-2 shadow-2xl backdrop-blur-2xl ring-1 ring-black/5 max-h-[460px] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#55aa2240_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-brand/35 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-brand/60">
                                <div className="px-2.5 py-1.5 border-b border-line/60 mb-1 flex items-center justify-between">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-mut">4 Ongoing Sites</span>
                                  <Link
                                    to="/our-projects#ongoing-projects"
                                    onClick={() => { setDesktopActiveProjectCategory(null); handleProjectSelect("ongoing-projects"); }}
                                    className="text-[10px] font-bold text-brand hover:text-brand-dark hover:underline transition-colors"
                                  >
                                    View All &rarr;
                                  </Link>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                  {ongoingProjects.map((proj) => {
                                    const slug = proj.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                                    return (
                                      <Link
                                        key={proj.name}
                                        to={`/our-projects#${slug}`}
                                        onClick={() => handleProjectItemSelect(proj.name)}
                                        className="group/proj flex items-center justify-between rounded-xl p-2 hover:bg-tint transition-all text-left"
                                      >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-brand-dark border border-brand/20">
                                            <Building2 className="h-4 w-4" />
                                          </div>
                                          <div className="flex flex-col min-w-0">
                                            <span className="text-xs font-bold text-deep truncate group-hover/proj:text-brand-dark transition-colors">
                                              {proj.name}
                                            </span>
                                            <span className="text-[10px] text-mut truncate">
                                              {proj.location}
                                            </span>
                                          </div>
                                        </div>
                                        <ArrowRight className="h-3 w-3 text-mut/40 opacity-0 group-hover/proj:opacity-100 group-hover/proj:text-brand-dark group-hover/proj:translate-x-0.5 shrink-0 ml-1.5 transition-all" />
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              if (l.to === "/services") {
                return (
                  <div key={l.to} className="relative group/services">
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        `relative flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-bold tracking-wide transition-all duration-150 cursor-pointer select-none active:scale-95 ${isActive
                          ? "bg-gradient-to-r from-brand to-brand-dark text-white shadow-md shadow-brand/30 -translate-y-0.5"
                          : "text-white/90 hover:text-white hover:bg-white/10"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{l.label}</span>
                          <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover/services:rotate-180" />
                          {/* Glowing active underline pill */}
                          {isActive && (
                            <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-5 rounded-full bg-brand shadow-[0_0_8px_rgba(85,170,34,0.9)]" />
                          )}
                        </>
                      )}
                    </NavLink>

                    {/* Clean Services Dropdown (All Services, No Unwanted Text) */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 opacity-0 invisible -translate-y-2 pointer-events-none group-hover/services:opacity-100 group-hover/services:visible group-hover/services:translate-y-0 group-hover/services:pointer-events-auto transition-all duration-200 w-72 sm:w-80">
                      <div className="overflow-hidden rounded-2xl border border-line/80 bg-white/98 p-1.5 shadow-2xl backdrop-blur-2xl ring-1 ring-black/5">
                        <div className="flex flex-col">
                          {serviceNavItems.map((s) => {
                            const Icon = s.icon;
                            return (
                              <Link
                                key={s.slug}
                                to={`/services#${s.slug}`}
                                onClick={() => handleServiceSelect(s.slug)}
                                className="group/item flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-150 hover:bg-tint hover:text-brand-dark cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-tint text-brand-dark group-hover/item:bg-brand-dark group-hover/item:text-white transition-colors duration-150">
                                    <Icon className="h-4 w-4 stroke-[2.2]" />
                                  </div>
                                  <span className="text-xs sm:text-[13px] font-bold text-deep group-hover/item:text-brand-dark transition-colors truncate">
                                    {s.title}
                                  </span>
                                </div>
                                <ArrowRight className="h-3.5 w-3.5 text-mut/40 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 group-hover/item:text-brand-dark transition-all duration-150 shrink-0 ml-2" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `relative flex items-center justify-center rounded-xl px-4 py-2 text-[13px] font-bold tracking-wide transition-all duration-150 cursor-pointer select-none active:scale-95 ${isActive
                      ? "bg-gradient-to-r from-brand to-brand-dark text-white shadow-md shadow-brand/30 -translate-y-0.5"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{l.label}</span>
                      {/* Glowing active underline pill */}
                      {isActive && (
                        <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-5 rounded-full bg-brand shadow-[0_0_8px_rgba(85,170,34,0.9)]" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* 3. Right: Download Brochure Button (Far Right) & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0 ml-auto lg:ml-0">
            {/* Download Brochure Button (Desktop header only - hidden on mobile to keep top bar clean) */}
            <a
              href="/danam-holdings-brochure.pdf"
              download="Danam-Holdings-Brochure.pdf"
              onClick={handleBrochureDownload}
              className="hidden lg:inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-brand hover:bg-brand-dark text-white border border-brand/50 px-3 py-1.5 sm:px-4.5 sm:py-2.5 text-xs sm:text-[13px] font-bold tracking-wide shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 select-none cursor-pointer shrink-0"
              title="Download Brochure"
            >
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.4] text-white shrink-0" />
              <span className="hidden min-[380px]:inline">Download </span>
              <span>Brochure</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-95 lg:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-white ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown (Clean Minimalist Pill Design matching User Screenshot) */}
        {open && (
          <div className="border-t border-line/60 bg-white/90 backdrop-blur-xl shadow-2xl rounded-b-[28px] lg:hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <nav
              className="container-x py-4 sm:py-5 flex flex-col gap-1.5"
              aria-label="Mobile"
            >
              {navLinks.map((l) => {
                const isProjects = l.to === "/our-projects";
                const isServices = l.to === "/services";
                const isHome = l.to === "/";
                const isAbout = l.to === "/about-us";

                const NavIcon = isHome
                  ? Home
                  : isAbout
                    ? Compass
                    : isProjects
                      ? Building2
                      : HardHat;

                if (isProjects) {
                  const isActive = pathname.startsWith("/our-projects");
                  return (
                    <div key={l.to} className="relative flex flex-col">
                      <div
                        className={`group relative flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-bold tracking-tight transition-all duration-200 cursor-pointer select-none ${isActive
                          ? "bg-[#edf7ea] text-[#244c0d] shadow-xs"
                          : "text-slate-800 hover:bg-slate-50 hover:text-brand-dark"
                          }`}
                      >
                        <Link
                          to="/our-projects"
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 flex-1 min-w-0"
                        >
                          <NavIcon
                            className={`h-4.5 w-4.5 shrink-0 transition-colors ${isActive ? "text-[#3da41c]" : "text-slate-400 group-hover:text-brand-dark"
                              }`}
                          />
                          <span>Our Projects</span>
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMobileProjectsOpen(!mobileProjectsOpen);
                          }}
                          aria-label="Toggle projects list"
                          className={`flex h-7 w-7 items-center justify-center rounded-lg transition-all cursor-pointer ${isActive
                            ? "text-[#244c0d] hover:bg-white/60"
                            : "text-slate-400 hover:bg-slate-200/60"
                            }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${mobileProjectsOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                      </div>

                      {/* Expanded Mobile Projects Sub-List with Nested Dropdowns */}
                      {mobileProjectsOpen && (
                        <div className="my-1.5 ml-4 pl-3.5 border-l-2 border-brand/30 flex flex-col gap-1 animate-in fade-in slide-in-from-top-1 duration-200">
                          
                          {/* 1. Completed Projects Mobile Item & Accordion */}
                          <div className="flex flex-col">
                            <div className="flex items-center justify-between py-2 px-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#edf7ea] hover:text-[#244c0d] transition-colors">
                              <Link
                                to="/our-projects#completed-projects"
                                onClick={() => handleProjectSelect("completed-projects")}
                                className="flex items-center gap-2 flex-1 min-w-0"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5 text-brand shrink-0" />
                                <span>Completed Projects</span>
                                <span className="text-[10px] font-semibold text-mut ml-1">10</span>
                              </Link>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setMobileCompletedOpen(!mobileCompletedOpen);
                                }}
                                className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-black/5 text-slate-500 cursor-pointer"
                              >
                                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${mobileCompletedOpen ? "rotate-180" : ""}`} />
                              </button>
                            </div>

                            {/* Nested 10 Completed Projects List */}
                            {mobileCompletedOpen && (
                              <div className="my-1 ml-3 pl-3 border-l border-brand/20 flex flex-col gap-1 animate-in fade-in slide-in-from-top-1 duration-150">
                                {projects.map((proj) => {
                                  const slug = proj.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                                  return (
                                    <Link
                                      key={proj.name}
                                      to={`/our-projects#${slug}`}
                                      onClick={() => handleProjectItemSelect(proj.name)}
                                      className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-[11px] font-medium text-slate-600 hover:text-brand-dark hover:bg-tint transition-colors"
                                    >
                                      <span className="h-1.5 w-1.5 rounded-full bg-brand/60 shrink-0" />
                                      <span className="truncate">{proj.name}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                          {/* 2. Ongoing Projects Mobile Item & Accordion */}
                          <div className="flex flex-col">
                            <div className="flex items-center justify-between py-2 px-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#edf7ea] hover:text-[#244c0d] transition-colors">
                              <Link
                                to="/our-projects#ongoing-projects"
                                onClick={() => handleProjectSelect("ongoing-projects")}
                                className="flex items-center gap-2 flex-1 min-w-0"
                              >
                                <ClipboardCheck className="h-3.5 w-3.5 text-brand shrink-0" />
                                <span>Ongoing Projects</span>
                                <span className="text-[10px] font-semibold text-mut ml-1">4</span>
                              </Link>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setMobileOngoingOpen(!mobileOngoingOpen);
                                }}
                                className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-black/5 text-slate-500 cursor-pointer"
                              >
                                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${mobileOngoingOpen ? "rotate-180" : ""}`} />
                              </button>
                            </div>

                            {/* Nested 4 Ongoing Projects List */}
                            {mobileOngoingOpen && (
                              <div className="my-1 ml-3 pl-3 border-l border-brand/20 flex flex-col gap-1 animate-in fade-in slide-in-from-top-1 duration-150">
                                {ongoingProjects.map((proj) => {
                                  const slug = proj.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                                  return (
                                    <Link
                                      key={proj.name}
                                      to={`/our-projects#${slug}`}
                                      onClick={() => handleProjectItemSelect(proj.name)}
                                      className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-[11px] font-medium text-slate-600 hover:text-brand-dark hover:bg-tint transition-colors"
                                    >
                                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                                      <span className="truncate">{proj.name}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                        </div>
                      )}
                    </div>
                  );
                }

                if (isServices) {
                  const isActive = pathname.startsWith("/services");
                  return (
                    <div key={l.to} className="relative flex flex-col">
                      <div
                        className={`group relative flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-bold tracking-tight transition-all duration-200 cursor-pointer select-none ${isActive
                          ? "bg-[#edf7ea] text-[#244c0d] shadow-xs"
                          : "text-slate-800 hover:bg-slate-50 hover:text-brand-dark"
                          }`}
                      >
                        <Link
                          to="/services"
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 flex-1 min-w-0"
                        >
                          <NavIcon
                            className={`h-4.5 w-4.5 shrink-0 transition-colors ${isActive ? "text-[#3da41c]" : "text-slate-400 group-hover:text-brand-dark"
                              }`}
                          />
                          <span>Services</span>
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMobileServicesOpen(!mobileServicesOpen);
                          }}
                          aria-label="Toggle services list"
                          className={`flex h-7 w-7 items-center justify-center rounded-lg transition-all cursor-pointer ${isActive
                            ? "text-[#244c0d] hover:bg-white/60"
                            : "text-slate-400 hover:bg-slate-200/60"
                            }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                      </div>

                      {/* Expanded Mobile Services Sub-List */}
                      {mobileServicesOpen && (
                        <div className="my-1.5 ml-4 pl-3.5 border-l-2 border-brand/30 flex flex-col gap-1 animate-in fade-in slide-in-from-top-1 duration-200">
                          {serviceNavItems.map((s) => {
                            const Icon = s.icon;
                            return (
                              <Link
                                key={s.slug}
                                to={`/services#${s.slug}`}
                                onClick={() => handleServiceSelect(s.slug)}
                                className="flex items-center gap-2 py-2 px-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#edf7ea] hover:text-[#244c0d] transition-colors"
                              >
                                <Icon className="h-3.5 w-3.5 text-brand shrink-0" />
                                <span className="truncate">{s.title}</span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-bold tracking-tight transition-all duration-200 cursor-pointer select-none ${isActive
                        ? "bg-[#edf7ea] text-[#244c0d] shadow-xs"
                        : "text-slate-800 hover:bg-slate-50 hover:text-brand-dark"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <NavIcon
                          className={`h-4.5 w-4.5 shrink-0 transition-colors ${isActive ? "text-[#3da41c]" : "text-slate-400 group-hover:text-brand-dark"
                            }`}
                        />
                        <span>{l.label}</span>
                      </>
                    )}
                  </NavLink>
                );
              })}

              {/* Subtle Divider Line */}
              <div className="my-2 border-t border-line/70" />

              {/* Mobile Menu Actions - Clean Hierarchy */}
              <div className="flex flex-col gap-2 pt-1">
                {/* 1. Download Brochure - Clean Text Button (No bulky pill or circle badge) */}
                <a
                  href="/danam-holdings-brochure.pdf"
                  download="Danam-Holdings-Brochure.pdf"
                  onClick={(e) => {
                    setOpen(false);
                    handleBrochureDownload(e);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-[#244c0d] hover:text-brand hover:bg-[#edf7ea] rounded-2xl transition-all cursor-pointer"
                >
                  <Download size={14} className="stroke-[2.4] text-[#3da41c]" />
                  <span>Download Brochure</span>
                </a>

                {/* 2. Contact Us - Primary Action Pill Button */}
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#244c0d] hover:bg-[#1a3809] text-white py-3 px-6 text-xs font-black uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                >
                  <span>Contact Us</span>
                  <ArrowRight size={14} className="stroke-[2.5]" />
                </Link>
              </div>
            </nav>
          </div>
        )}

        {/* Brochure Notice Toast Notification */}
        {toastMsg && (
          <div className="fixed bottom-6 right-6 z-50 max-w-sm rounded-2xl border border-brand/40 bg-deep/95 p-4 text-white shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-3 duration-300">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand text-deep">
                <Download className="h-4 w-4 stroke-[2.5]" />
              </div>
              <div className="flex-1 text-xs">
                <p className="font-bold text-white mb-0.5">Brochure Update</p>
                <p className="text-white/85 leading-relaxed">{toastMsg}</p>
                <div className="mt-2.5 flex items-center gap-2">
                  <a
                    href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
                      "Hello Danam Holdings, please share the latest project brochure and floor plans."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-brand hover:underline"
                  >
                    <span>Request on WhatsApp</span>
                    <ArrowRight size={12} />
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setToastMsg(null)}
                className="text-white/60 hover:text-white text-sm px-1 cursor-pointer"
                aria-label="Close notification"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
