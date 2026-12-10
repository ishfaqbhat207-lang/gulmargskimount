"use client";

import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingActions() {
  return (
    <>
      {/* Floating WhatsApp Button (All pages, bottom-right) */}
      <a
        href={siteConfig.contact.whatsappDefaultHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Gulmarg Ski Mount Adventures"
        className="animate-wa-pulse fixed bottom-6 right-6 z-40 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-[#053D1D] shadow-xl transition-transform hover:scale-105"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Floating Call Button (Mobile only, bottom-left) */}
      <a
        href={siteConfig.contact.telHref}
        aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
        className="fixed bottom-5 left-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0A]/90 text-white shadow-xl backdrop-blur-md transition-colors hover:border-[#F2551D] hover:text-[#F2551D] md:hidden"
      >
        <Phone className="h-5 w-5 text-[#F2551D]" aria-hidden="true" />
      </a>
    </>
  );
}
