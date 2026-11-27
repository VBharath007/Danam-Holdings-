import { company } from "../data/company";

export default function WhatsAppButton() {
  return (
    <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello Danam Holdings, I would like to discuss a project.")}`}
      target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lift hover:bg-[#1ebe5b] transition-transform active:scale-95 shadow-[0_4px_20px_rgba(37,211,102,0.45)]">
      <svg className="h-6 w-6 sm:h-7 sm:w-7 fill-white" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 1.67c2.2 0 4.26.86 5.82 2.42 1.56 1.56 2.41 3.63 2.41 5.83 0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.14l-.3-.18-3.12.82.83-3.04-.2-.32a8.196 8.196 0 01-1.25-4.38c0-4.54 3.7-8.24 8.24-8.24zm-3.51 3.66c-.16 0-.43.06-.66.31-.22.25-.85.84-.85 2.06 0 1.22.89 2.39 1.01 2.56.13.17 1.74 2.66 4.2 3.72.59.25 1.04.4 1.4.52.59.18 1.13.16 1.56.09.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28-.24-.13-1.45-.72-1.68-.8-.22-.09-.39-.13-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.1-.51.11-.12.25-.3.38-.44.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.13-.53-1.28-.73-1.76-.19-.47-.39-.4-.54-.41-.15-.01-.32-.02-.48-.02z"/>
      </svg>
    </a>
  );
}
