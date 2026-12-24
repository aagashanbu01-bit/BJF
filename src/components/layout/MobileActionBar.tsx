"use client";

import { MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function MobileActionBar() {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-30 flex items-center justify-between gap-2 rounded-full border border-white/15 bg-[#0B0D0B]/92 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-xl lg:hidden">
      <a
        href="#menu"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F6F1]"
      >
        <UtensilsCrossed className="h-3.5 w-3.5 text-[#A3E635]" />
        Menu
      </a>
      <a
        href={BUSINESS.phoneHref}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F6F1]"
      >
        <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
        Call
      </a>
      <a
        href={BUSINESS.googleMapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#A3E635] py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B0D0B]"
      >
        <MapPin className="h-3.5 w-3.5" />
        Visit
      </a>
    </div>
  );
}
