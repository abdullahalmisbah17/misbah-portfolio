"use client";

import { ArrowDown } from "lucide-react";

export default function FooterScrollButton() {
  const scrollToFooter = () => {
    const footer = document.getElementById("footer");

    footer?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToFooter}
      aria-label="Scroll to footer"
      title="Go to Footer"
      className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center border border-[#10B981]/50 bg-[#102923] text-[#34D399] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981] hover:bg-[#10B981] hover:text-[#071A17] sm:bottom-28 sm:right-8"
    >
      <ArrowDown size={21} />
    </button>
  );
}
