import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/ContactForm";
import FaqSection from "../components/FaqSection";
import usePageTitle from "../components/usePageTitle";
import { company } from "../data/company";

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-b border-line py-5">
      <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center bg-tint text-brand-dark">{icon}</span>
      <div className="min-w-0"><small className="block text-[11px] font-bold uppercase tracking-[0.2em] text-leaf">{label}</small>{children}</div>
    </div>
  );
}

export default function Contact() {
  usePageTitle("Contact Us");
  const location = useLocation();

  // Smooth scroll to #office anchor when navigated from View Office button
  useEffect(() => {
    if (location.hash === "#office") {
      const el = document.getElementById("office");
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }, [location]);

  return (
    <>
      {/* Contact Hero Banner: Seamless transparent navbar on mobile & desktop with dedicated mobile headroom */}
      <div className="relative w-full overflow-hidden">
        <picture className="w-full block">
          <source media="(max-width: 639px)" srcSet="/contactbanner-mobile.webp" />
          <img
            src="/contactbanner.webp"
            alt="Contact Danam Holdings - Let's discuss your project"
            className="w-full h-auto block"
          />
        </picture>

        {/* Top Dark Gradient: ensures transparent navbar contrast and readability across mobile and desktop */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-36 lg:h-44 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-10" />

        {/* Floating Breadcrumb Pill: compact tag on bottom-left, avoids slicing across the image or hands */}
        <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-8 lg:left-12 z-20">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md px-3.5 py-1.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-ink/80 border border-white/60 shadow-sm">
            <Link to="/" className="hover:text-brand font-medium transition-colors">Home</Link>
            <span className="opacity-50">/</span>
            <span className="font-bold text-ink">Contact Us</span>
          </div>
        </div>
      </div>
      <section id="office" className="section scroll-mt-20">
        <div className="container-x grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Get In Touch" title="We would love to hear from you" />
            <div className="mt-6">
              <Row icon={<MapPin size={20} />} label="Office Address">
                <address className="not-italic text-base text-deep sm:text-lg">{company.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
                <a href={company.address.mapLink} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm font-semibold text-brand-dark underline">Get Directions</a>
              </Row>
              <Row icon={<Phone size={20} />} label="Phone">
                <div className="tabular-nums">
                  <a href={company.phoneHref} className="font-serif text-xl text-deep sm:text-2xl hover:text-brand-dark transition-colors">{company.phone}</a>
                </div>
              </Row>
              <Row icon={<Mail size={20} />} label="Email">
                <div className="flex flex-col gap-1 font-serif text-lg text-deep sm:text-xl">
                  <a
                    href={`mailto:${company.email}`}
                    className="hover:text-brand-dark transition-colors"
                  >
                    {company.email}
                  </a>
                  <a
                    href={`mailto:${company.emailSales}`}
                    className="hover:text-brand-dark transition-colors"
                  >
                    {company.emailSales}
                  </a>
                </div>
              </Row>
              <Row icon={<Clock size={20} />} label="Working Hours"><b className="font-serif text-lg font-semibold text-deep sm:text-xl">{company.hours}</b></Row>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <div className="h-[320px] w-full border-y border-line sm:h-[400px]">
        <iframe title="Danam Holdings office location" src={company.address.mapEmbed} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <FaqSection limit={5} tint showButton={false} />
    </>
  );
}
