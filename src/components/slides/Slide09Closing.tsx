"use client";

import { ArrowUpRight, Instagram, MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { BjfMonogram } from "@/components/ui/BjfMonogram";
import { BUSINESS } from "@/data/business";
import { TextReveal } from "@/components/motion/TextReveal";

export function Slide09Closing() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0B0D0B] pt-24 pb-28 sm:pt-32 lg:pb-12"
    >
      {/* Dramatic closing emerald + citrus glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 28%, rgba(163,230,53,0.16), rgba(15,31,23,0.5) 45%, #0B0D0B 82%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main CTA Band */}
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#A3E635]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F7F6F1]/90">
              09 / Your Table Awaits
            </span>
          </div>

          <TextReveal
            as="h2"
            className="mx-auto max-w-5xl font-display text-[clamp(2.4rem,6.4vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[#F7F6F1]"
          >
            YOUR NEXT REFRESHING
          </TextReveal>
          <TextReveal
            as="div"
            delay={0.1}
            className="mx-auto max-w-5xl font-serif text-[clamp(2.5rem,6.6vw,5.6rem)] font-medium italic leading-[0.98] text-[#A3E635]"
          >
            moment starts here.
          </TextReveal>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#A7AEA5] sm:text-base">
            Drop by Meyyanur Main Road in Salem for chilled Pineapple Kulukky,
            Pistachio Kunafa shakes, Faloodas, sizzling brownies, and late-evening
            quick bites.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0D0B] transition hover:bg-[#BEF264]"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Explore Menu
            </a>
            <a
              href={BUSINESS.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F6F1] transition hover:border-[#A3E635] hover:text-[#A3E635]"
            >
              <MapPin className="h-4 w-4" />
              Visit Us
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F6F1] transition hover:border-[#F59E0B] hover:text-[#F59E0B]"
            >
              <Phone className="h-4 w-4" />
              Call Outlet
            </a>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F6F1] transition hover:border-[#DC2626] hover:text-[#F7F6F1]"
            >
              <Instagram className="h-4 w-4 text-[#DC2626]" />
              {BUSINESS.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="mt-24 grid grid-cols-1 gap-10 border-t border-white/10 pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <BjfMonogram size="lg" />
              <div>
                <p className="font-display text-lg font-bold tracking-[0.12em] text-[#F7F6F1]">
                  {BUSINESS.brandShort}
                </p>
                <p className="text-xs text-[#A7AEA5]">{BUSINESS.legalName}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#A7AEA5]">
              {BUSINESS.tagline}
              <br />
              {BUSINESS.fullAddress}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#A7AEA5]">
              <li><a href="#story" className="hover:text-[#F7F6F1]">Brand Story</a></li>
              <li><a href="#signatures" className="hover:text-[#F7F6F1]">Signature Products</a></li>
              <li><a href="#experience" className="hover:text-[#F7F6F1]">3D Product Lab</a></li>
              <li><a href="#menu" className="hover:text-[#F7F6F1]">Menu Directory</a></li>
              <li><a href="#atmosphere" className="hover:text-[#F7F6F1]">Atmosphere Gallery</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
              Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#A7AEA5]">
              <li>
                <a href={BUSINESS.phoneHref} className="hover:text-[#F7F6F1] tabular-nums">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>Mon–Thu, Sat–Sun: 10:30 AM – 11:30 PM</li>
              <li>Fri: 10:45 AM – 12:15 PM, 2:30 – 11:30 PM</li>
              <li>
                <a
                  href={BUSINESS.zomatoOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F6F1]"
                >
                  Order Online · Zomato ({BUSINESS.zomatoRating}★)
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F6F1]"
                >
                  Instagram · {BUSINESS.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F6F1]"
                >
                  Google Maps · {BUSINESS.plusCode}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental subtle watermark */}
        <div
          className="pointer-events-none mt-12 overflow-hidden whitespace-nowrap text-center font-display text-[13vw] font-bold leading-none tracking-[-0.05em] text-white/[0.03] select-none"
          aria-hidden="true"
        >
          JUICY SALEM
        </div>

        {/* Legal & Agency Credit Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-[11px] text-[#A7AEA5] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalName}, Salem. All rights
            reserved.
          </p>
          {BUSINESS.agencyCredit.enabled && (
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#A7AEA5]/80">
              Digital Experience by{" "}
              <span className="font-semibold text-[#F7F6F1]">
                {BUSINESS.agencyCredit.name}
              </span>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
