import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { faqs } from "../data/company";

export default function FaqSection({
  limit,
  tint = false,
  showButton = true,
}: {
  limit?: number;
  tint?: boolean;
  showButton?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? faqs.slice(0, limit) : faqs;

  // Split into 2 parallel columns so FAQ cards sit side-by-side (cuts vertical height in half)
  const col1 = list.filter((_, i) => i % 2 === 0);
  const col2 = list.filter((_, i) => i % 2 !== 0);

  const renderFaqCard = (f: { q: string; a: string }, originalIndex: number) => {
    const isOpen = open === originalIndex;
    const formattedNum = String(originalIndex + 1).padStart(2, "0");

    return (
      <div
        key={f.q}
        className={`group rounded-2xl border transition-all duration-300 ${
          isOpen
            ? "border-brand/50 border-l-[4px] border-l-brand bg-white shadow-md shadow-brand/5 ring-1 ring-brand/10"
            : "border-line/90 bg-white hover:border-brand/35 hover:shadow-md hover:-translate-y-0.5"
        }`}
      >
        <h3 className="font-sans text-base font-semibold tracking-normal">
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => setOpen(isOpen ? null : originalIndex)}
            className="flex w-full cursor-pointer items-start justify-between gap-3.5 p-4 sm:p-5 text-left transition-colors"
          >
            <div className="flex items-start gap-3 min-w-0">
              {/* Catchy numbering chip */}
              <span
                className={`shrink-0 font-mono text-[11px] font-bold px-2 py-0.5 rounded-lg border transition-all duration-200 mt-0.5 ${
                  isOpen
                    ? "bg-brand text-white border-brand shadow-xs"
                    : "bg-tint text-brand-dark border-brand/25 group-hover:bg-brand-dark group-hover:text-white group-hover:border-brand-dark"
                }`}
              >
                {formattedNum}
              </span>
              <span
                className={`text-sm sm:text-[15px] font-bold transition-colors duration-200 leading-snug ${
                  isOpen ? "text-brand-dark" : "text-deep group-hover:text-brand-dark"
                }`}
              >
                {f.q}
              </span>
            </div>

            {/* Catchy rotating plus/minus button with calm brand colors */}
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 mt-0.5 ${
                isOpen
                  ? "bg-brand-dark text-white border-brand-dark shadow-xs"
                  : "bg-tint/80 border-brand/25 text-brand-dark group-hover:bg-brand-dark group-hover:text-white group-hover:border-brand-dark group-hover:rotate-90 group-hover:shadow-xs"
              }`}
            >
              {isOpen ? (
                <Minus size={15} className="stroke-[2.5]" />
              ) : (
                <Plus size={15} className="stroke-[2.5]" />
              )}
            </span>
          </button>
        </h3>

        {isOpen && (
          <div className="border-t border-line/60 px-4 sm:px-5 pt-3.5 pb-5 bg-gradient-to-b from-tint/25 to-white rounded-b-2xl">
            <p className="text-xs sm:text-sm leading-relaxed text-mut pl-0 sm:pl-9">
              {f.a}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <section className={`section ${tint ? "bg-tint" : "bg-white"}`}>
      <div className="container-x">
        {/* Header row with heading, subtle badge, and direct action button */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-tint px-3 py-1 text-[11px] font-bold text-brand-dark border border-brand/20">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand"></span>
                </span>
                <span>Quick Answers &bull; Tap to expand</span>
              </span>
            </div>
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently asked questions"
              sub="Quick answers to common questions about our construction, renovation & project services."
            />
          </div>
          {showButton && (
            <div className="shrink-0 flex justify-start sm:justify-end">
              <Link
                to="/contact#contact-form"
                className="group inline-flex items-center gap-2 rounded-2xl border border-brand-dark/30 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-dark shadow-xs transition-all duration-300 hover:bg-brand-dark hover:text-white hover:border-brand-dark hover:shadow-md"
              >
                <span>Ask Us Directly</span>
                <ArrowRight size={14} className="stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>

        {/* 2-Column Responsive Grid: Cuts vertical scroll height in half */}
        <div className="grid gap-3.5 md:grid-cols-2 items-start">
          <div className="flex flex-col gap-3.5">
            {col1.map((f, i) => renderFaqCard(f, i * 2))}
          </div>
          <div className="flex flex-col gap-3.5">
            {col2.map((f, i) => renderFaqCard(f, i * 2 + 1))}
          </div>
        </div>
      </div>
    </section>
  );
}
