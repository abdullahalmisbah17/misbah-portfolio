import { SiWhatsapp } from "react-icons/si";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/8801607578220"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      title="Chat with me on WhatsApp"
      className="group fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.30)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-[0_12px_40px_rgba(37,211,102,0.45)] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <SiWhatsapp size={30} />

      {/* Tooltip */}
      <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap border border-[#24443A] bg-[#102923] px-4 py-2 text-xs font-semibold text-[#ECFDF5] opacity-0 shadow-xl transition-all duration-300 group-hover:block group-hover:opacity-100 sm:block">
        Chat with me
      </span>

      {/* Pulse Effect */}
      <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/30" />
    </a>
  );
}
