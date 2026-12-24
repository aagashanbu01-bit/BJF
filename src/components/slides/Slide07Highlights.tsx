"use client";

import { motion } from "framer-motion";
import { Star, Clock, MapPin, Layers } from "lucide-react";
import { BUSINESS, VERIFIED_REVIEW_SNIPPETS } from "@/data/business";
import { TextReveal } from "@/components/motion/TextReveal";

export function Slide07Highlights() {
  return (
    <section
      id="highlights"
      className="relative overflow-hidden bg-[#0B0D0B] py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#A3E635]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
              07 / Why Choose BJF
            </span>
          </div>
          <TextReveal
            as="h2"
            className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1] tracking-[-0.03em] text-[#F7F6F1]"
          >
            Trusted across Salem.
          </TextReveal>
        </div>

        {/* 4-Card Verified Metrics Bento */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Rating Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 md:col-span-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                  Verified Google Rating
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-6xl font-bold tracking-tight text-[#F7F6F1] tabular-nums">
                    {BUSINESS.rating}
                  </span>
                  <span className="text-lg text-[#A7AEA5]">/ 5.0</span>
                </div>
                <p className="mt-1 text-xs text-[#A7AEA5] tabular-nums">
                  Based on {BUSINESS.reviewCount.toLocaleString("en-IN")} reviews
                </p>
              </div>
              <Star className="h-9 w-9 fill-[#F59E0B] text-[#F59E0B]" />
            </div>

            <div className="mt-7 space-y-2">
              {BUSINESS.ratingBreakdown.map((row) => {
                const pct = Math.round((row.count / BUSINESS.reviewCount) * 100);
                return (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-7 text-[#A7AEA5] tabular-nums">
                      {row.stars}★
                    </span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#A3E635]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-[#A7AEA5] tabular-nums">
                      {row.count}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right 3 Verified Pillars */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="glass-panel rounded-3xl p-6"
            >
              <Layers className="h-6 w-6 text-[#A3E635]" />
              <h3 className="mt-5 font-display text-xl font-bold text-[#F7F6F1]">
                Wide Variety
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A7AEA5]">
                Juices, Kulukky coolers, Pistachio Kunafa shakes, Malbas,
                Faloodas, sizzling brownies, waffles, Kathi rolls &amp; loaded
                fries.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="glass-panel rounded-3xl p-6"
            >
              <Clock className="h-6 w-6 text-[#F59E0B]" />
              <h3 className="mt-5 font-display text-xl font-bold text-[#F7F6F1]">
                Late Evening Hours
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A7AEA5]">
                Open from 10:30 AM until 11:30 PM on regular days — ideal for
                afternoon refreshers or night dessert runs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-panel rounded-3xl p-6 sm:col-span-2"
            >
              <MapPin className="h-6 w-6 text-[#DC2626]" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#F7F6F1]">
                Central Meyyanur Main Road Spot
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A7AEA5]">
                Conveniently positioned at State Bank Colony, Alagapuram
                Periyaputhur, Salem (636004), with pickup &amp; Zomato delivery
                availability noted on Google Maps.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Verified Review Snippet Marquee */}
      <div className="mt-16 overflow-hidden border-y border-white/10 py-6">
        <div className="flex w-max animate-marquee gap-5">
          {[...VERIFIED_REVIEW_SNIPPETS, ...VERIFIED_REVIEW_SNIPPETS].map(
            (rev, idx) => (
              <div
                key={`${rev.id}-${idx}`}
                className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#121612] p-5 sm:w-[370px]"
              >
                <div className="flex items-center gap-1 text-[#F59E0B]">
                  {Array.from({ length: rev.rating }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-[#F59E0B]" />
                  ))}
                </div>
                <p className="mt-3 font-serif text-base italic leading-relaxed text-[#F7F6F1]">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#A7AEA5]">
                  {rev.author} · {rev.context}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
