"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin, Star } from "lucide-react";
import { BUSINESS } from "@/data/business";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(163,230,53,0.28),rgba(245,158,11,0.12)_50%,transparent_72%)] blur-2xl animate-pulse" />
    </div>
  ),
});

export function Slide01Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0B0D0B] pt-24 pb-24 sm:pt-28 lg:pb-8"
    >
      {/* Layered studio atmospheric gradients */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 68% 48%, rgba(163,230,53,0.14), rgba(15,31,23,0.45) 45%, rgba(11,13,11,0.98) 78%), radial-gradient(ellipse 40% 42% at 22% 80%, rgba(245,158,11,0.09), transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Giant subtle typographic background watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden whitespace-nowrap text-center font-display text-[20vw] font-bold leading-none tracking-[-0.05em] text-stroke-subtle opacity-60 select-none"
        aria-hidden="true"
      >
        JUICY SALEM
      </div>

      {/* Main Split Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left Copy Column */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex max-w-full flex-col items-start gap-1.5 rounded-2xl border border-white/15 bg-white/[0.04] px-3.5 py-2 backdrop-blur-md sm:inline-flex sm:flex-row sm:items-center sm:gap-2.5 sm:rounded-full sm:py-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#DC2626] shadow-[0_0_10px_rgba(220,38,38,0.85)]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F6F1]/90">
                {BUSINESS.legalName}
              </span>
            </div>
            <span className="hidden text-white/20 sm:inline">•</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#F59E0B] tabular-nums">
              <Star className="h-3 w-3 fill-[#F59E0B]" />
              {BUSINESS.rating} ({BUSINESS.reviewCount.toLocaleString("en-IN")})
            </span>
          </motion.div>

          <div className="space-y-1">
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.9rem,7.2vw,6.2rem)] font-bold leading-[0.93] tracking-[-0.04em] text-[#F7F6F1]"
            >
              FRESHNESS,
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3rem,7.5vw,6.4rem)] font-medium italic leading-[0.94] tracking-[-0.02em] text-[#A3E635]"
            >
              Reimagined.
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-sm leading-relaxed text-[#A7AEA5] sm:text-base"
          >
            {BUSINESS.tagline} Crafted fresh juices, spiced Pineapple Kulukky,
            Pistachio Kunafa shakes, layered Malbas, Faloodas, sizzling brownies,
            and savory Kathi rolls on Meyyanur Main Road, Salem.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#signatures"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#A3E635] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0D0B] shadow-[0_0_32px_rgba(163,230,53,0.28)] transition hover:bg-[#BEF264]"
            >
              Explore Signatures
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={BUSINESS.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F6F1] backdrop-blur-md transition hover:border-[#A3E635]/60 hover:text-[#A3E635]"
            >
              <MapPin className="h-4 w-4 text-[#A3E635]" />
              Visit Salem Outlet
            </a>
          </motion.div>

          {/* Key quick-facts bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.56 }}
            className="mt-10 grid w-full max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-5"
          >
            <div>
              <p className="font-display text-lg font-bold text-[#F7F6F1] tabular-nums sm:text-xl">
                10:30<span className="text-xs font-medium text-[#A3E635]"> AM</span>
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#A7AEA5]">
                Opens Daily
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[#F7F6F1] tabular-nums sm:text-xl">
                11:30<span className="text-xs font-medium text-[#F59E0B]"> PM</span>
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#A7AEA5]">
                Night Hours
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[#F7F6F1] tabular-nums sm:text-xl">
                {BUSINESS.rating}
                <span className="text-xs font-medium text-[#F59E0B]"> ★</span>
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#A7AEA5]">
                Google Score
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Interactive 3D Hero Beverage Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto h-[320px] w-full max-w-[540px] sm:h-[460px] lg:order-2 lg:col-span-6 lg:h-[600px] lg:max-w-none"
        >
          {/* Ambient halo behind 3D vessel */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[85px]"
            style={{
              background:
                "radial-gradient(circle, rgba(163,230,53,0.65), rgba(245,158,11,0.35) 55%, transparent 80%)",
            }}
            aria-hidden="true"
          />

          <HeroCanvas flavor="kulukky" />

          {/* Floating callout chip */}
          <div className="pointer-events-none absolute bottom-4 right-2 hidden items-center gap-2.5 rounded-full border border-white/15 bg-[#0B0D0B]/70 px-3.5 py-2 backdrop-blur-md sm:flex">
            <span className="h-2 w-2 rounded-full bg-[#A3E635] animate-pulse" />
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F6F1]/85">
              Interactive 3D · Pineapple Kulukky
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto mt-4 flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A7AEA5]">
          01 / 09 — Meyyanur Main Rd, Salem
        </span>
        <a
          href="#story"
          className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3E635] transition hover:opacity-80"
        >
          Scroll to Explore
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
