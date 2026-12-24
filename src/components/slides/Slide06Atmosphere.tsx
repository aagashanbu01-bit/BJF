"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_SLOTS } from "@/data/gallery";
import { BUSINESS } from "@/data/business";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

export function Slide06Atmosphere() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % GALLERY_SLOTS.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + GALLERY_SLOTS.length) % GALLERY_SLOTS.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  return (
    <section
      id="atmosphere"
      className="relative w-full bg-gradient-to-b from-[#0B0D0B] via-[#111713] to-[#0B0D0B] py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A3E635]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
                06 / Restaurant Atmosphere
              </span>
            </div>
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1] tracking-[-0.03em] text-[#F7F6F1]"
            >
              Inside BJF Salem.
            </TextReveal>
            <p className="mt-3 max-w-xl text-sm text-[#A7AEA5] sm:text-base">
              Reserved exclusively for approved high-resolution photographs and
              videos of the real Meyyanur Main Road outlet — zero stock cafe
              interiors used.
            </p>
          </div>

          <a
            href={BUSINESS.googleMapsPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F6F1] transition hover:border-[#A3E635] hover:text-[#A3E635]"
          >
            View {BUSINESS.totalMapsMediaCount} Outlet Photos on Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12">
          {GALLERY_SLOTS.map((slot, idx) => {
            const spanClass =
              idx === 0
                ? "md:col-span-7 md:aspect-[16/9]"
                : idx === 1
                ? "md:col-span-5 md:aspect-[4/3]"
                : idx === 2
                ? "md:col-span-4 md:aspect-[4/5]"
                : idx === 3
                ? "md:col-span-4 md:aspect-[4/5]"
                : "md:col-span-4 md:aspect-[4/5]";

            return (
              <motion.button
                key={slot.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={cn(
                  "group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[linear-gradient(155deg,#17201A_0%,#0E120F_60%,#0A0C0A_100%)] p-6 text-left transition-all hover:border-[#A3E635]/45",
                  spanClass
                )}
              >
                {/* Decorative blueprint frame lines */}
                <div className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-white/[0.08]" />
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-25 blur-3xl transition-opacity group-hover:opacity-45"
                  style={{
                    background:
                      idx % 2 === 0 ? "#A3E635" : idx === 2 ? "#DC2626" : "#F59E0B",
                  }}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#A3E635]">
                    <Camera className="h-4 w-4" />
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
                    Slot 0{idx + 1}
                  </span>
                </div>

                <div className="relative z-10 mt-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A3E635]">
                    {slot.assetNote}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F7F6F1]">
                    {slot.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A7AEA5]">
                    {slot.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={GALLERY_SLOTS[lightboxIdx].title}
          >
            <div
              className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#121612] p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery preview"
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F7F6F1] hover:border-[#A3E635]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
                {GALLERY_SLOTS[lightboxIdx].assetNote}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F7F6F1]">
                {GALLERY_SLOTS[lightboxIdx].title}
              </h3>
              <p className="mt-2 text-sm text-[#A7AEA5]">
                {GALLERY_SLOTS[lightboxIdx].subtitle}
              </p>

              <div className="mt-6 flex aspect-[16/9] items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0B0D0B] p-6 text-center">
                <div className="max-w-sm space-y-3">
                  <Camera className="mx-auto h-8 w-8 text-[#A3E635]" />
                  <p className="text-xs leading-relaxed text-[#A7AEA5]">
                    This frame is wired to render the verified client asset once
                    high-res permissions are supplied. View existing customer
                    photos directly on Google Maps.
                  </p>
                  <a
                    href={BUSINESS.googleMapsPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#A3E635] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B0D0B]"
                  >
                    Open Google Maps Photos
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + GALLERY_SLOTS.length) %
                        GALLERY_SLOTS.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-[#F7F6F1] hover:border-[#A3E635]"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <span className="text-xs text-[#A7AEA5] tabular-nums">
                  0{lightboxIdx + 1} / 0{GALLERY_SLOTS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % GALLERY_SLOTS.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-[#F7F6F1] hover:border-[#A3E635]"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
