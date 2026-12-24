"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageSquareQuote, ArrowUpRight } from "lucide-react";
import { SIGNATURE_PRODUCTS } from "@/data/menu";
import { ProductPosterArt } from "@/components/ui/ProductPosterArt";
import { TextReveal } from "@/components/motion/TextReveal";
import { formatPrice, cn } from "@/lib/utils";

export function Slide03Signatures() {
  const [index, setIndex] = useState(0);
  const active = SIGNATURE_PRODUCTS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + SIGNATURE_PRODUCTS.length) % SIGNATURE_PRODUCTS.length);
  const next = () => setIndex((i) => (i + 1) % SIGNATURE_PRODUCTS.length);

  return (
    <section
      id="signatures"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#0B0D0B] py-24 sm:py-32"
    >
      {/* Dynamic product ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 52% 52% at 62% 52%, ${active.glowHex}, transparent 72%)`,
        }}
        aria-hidden="true"
      />

      {/* Giant kinetic watermark behind active product */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden text-center font-display text-[22vw] font-bold leading-none tracking-[-0.05em] text-white/[0.03] select-none transition-all duration-700"
        aria-hidden="true"
      >
        {active.watermark}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A3E635]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
                03 / Signature Campaign
              </span>
            </div>
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.2rem,5vw,4.1rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#F7F6F1]"
            >
              Crafted to stand out.
            </TextReveal>
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-2 font-display text-sm font-medium text-[#A7AEA5] tabular-nums">
              0{index + 1} / 0{SIGNATURE_PRODUCTS.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous signature product"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F7F6F1] transition hover:border-[#A3E635] hover:text-[#A3E635]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next signature product"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F7F6F1] transition hover:border-[#A3E635] hover:text-[#A3E635]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Campaign Showcase Stage */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Featured Copy */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  {active.badge && (
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0B0D0B]"
                      style={{ backgroundColor: active.accentHex }}
                    >
                      {active.badge}
                    </span>
                  )}
                  {active.reviewMentions && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F7F6F1]/80 tabular-nums">
                      <MessageSquareQuote className="h-3 w-3 text-[#F59E0B]" />
                      {active.reviewMentions} Google Mentions
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F7F6F1]">
                  {active.name}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A7AEA5] sm:text-base">
                  {active.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#A7AEA5]">
                      Zomato Price
                    </p>
                    <p className="mt-0.5 font-display text-xl font-bold text-[#F7F6F1] tabular-nums">
                      {formatPrice(active.priceInr)}
                    </p>
                  </div>
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F7F6F1] transition hover:border-[#A3E635] hover:text-[#A3E635]"
                  >
                    View Full 91-Item Menu
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Oversized Product Stage */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.94, rotateY: -6 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.96, rotateY: 6 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group relative mx-auto aspect-[4/4.3] w-full max-w-[520px] overflow-hidden rounded-[2.2rem] border border-white/15 shadow-[0_36px_90px_rgba(0,0,0,0.72)]"
              >
                <ProductPosterArt
                  id={active.id}
                  name={active.name}
                  image={active.image}
                  className="h-full w-full"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Selector Pill Strip */}
        <div className="mt-12 flex gap-2.5 overflow-x-auto pb-2 no-scrollbar">
          {SIGNATURE_PRODUCTS.map((item, idx) => {
            const isActive = idx === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wide transition-all",
                  isActive
                    ? "border-white/30 bg-white/[0.1] text-[#F7F6F1] shadow-[0_0_20px_rgba(0,0,0,0.45)]"
                    : "border-white/10 bg-white/[0.02] text-[#A7AEA5] hover:border-white/20 hover:text-[#F7F6F1]"
                )}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.accentHex }}
                />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
