"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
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
          i === null ? null : (i + 1) % GALLERY_ITEMS.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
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
                06 / Real Outlet Gallery
              </span>
            </div>
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1] tracking-[-0.03em] text-[#F7F6F1]"
            >
              Inside BJF Salem.
            </TextReveal>
            <p className="mt-3 max-w-xl text-sm text-[#A7AEA5] sm:text-base">
              Real photographs sourced from the verified Bangalore Juicy &amp;
              Foods (BJF) Google Maps listing &amp; official partner profiles.
            </p>
          </div>

          <a
            href={BUSINESS.googleMapsShortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F6F1] transition hover:border-[#A3E635] hover:text-[#A3E635]"
          >
            All {BUSINESS.totalMapsMediaCount} Photos on Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Asymmetric Real Photo Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-7 aspect-[16/10]"
                : idx === 1
                ? "lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[340px]"
                : idx < 5
                ? "lg:col-span-4 aspect-[4/4.2]"
                : "lg:col-span-3 aspect-[4/4.5]";

            const badgeColor =
              item.status === "owner"
                ? "bg-[#A3E635] text-[#0B0D0B]"
                : item.status === "partner"
                ? "bg-[#F59E0B] text-[#0B0D0B]"
                : "bg-black/65 text-[#F7F6F1] border border-white/20";

            const badgeText =
              item.status === "owner"
                ? "Owner Official"
                : item.status === "partner"
                ? "Official Partner"
                : "Maps Photo";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: Math.min(idx * 0.04, 0.24) }}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-white/12 bg-[#121612] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]",
                  spanClass
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Cinematic dark vignette */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(9,11,9,0.92) 0%, rgba(9,11,9,0.28) 45%, rgba(9,11,9,0.18) 100%)",
                  }}
                />

                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur-md",
                      badgeColor
                    )}
                  >
                    {badgeText}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-[#F7F6F1] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-base font-bold leading-snug text-[#F7F6F1] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#F7F6F1]/75">
                    {item.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <p className="mt-6 text-[11px] text-[#A7AEA5]/80">
          Images marked &ldquo;Maps Photo&rdquo; are publicly indexed customer
          captures shown during development preview; confirm owner/author usage
          permission before final commercial launch.
        </p>
      </div>

      {/* Real Image Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={GALLERY_ITEMS[lightboxIdx].title}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#111511] p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery preview"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/65 text-[#F7F6F1] backdrop-blur-md hover:border-[#A3E635]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#080A08]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={GALLERY_ITEMS[lightboxIdx].image}
                  alt={GALLERY_ITEMS[lightboxIdx].title}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F7F6F1] sm:text-xl">
                    {GALLERY_ITEMS[lightboxIdx].title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A7AEA5]">
                    {GALLERY_ITEMS[lightboxIdx].credit}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + GALLERY_ITEMS.length) %
                          GALLERY_ITEMS.length
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-[#F7F6F1] hover:border-[#A3E635]"
                  >
                    <ChevronLeft className="h-4 w-4" /> Prev
                  </button>
                  <span className="text-xs text-[#A7AEA5] tabular-nums">
                    {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                    {String(GALLERY_ITEMS.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-[#F7F6F1] hover:border-[#A3E635]"
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
