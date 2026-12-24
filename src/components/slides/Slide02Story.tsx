"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Coffee, Utensils } from "lucide-react";
import { TextReveal } from "@/components/motion/TextReveal";
import { ProductPosterArt } from "@/components/ui/ProductPosterArt";
import { BUSINESS } from "@/data/business";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    id: "coolers",
    icon: Sparkles,
    title: "Juices & Spiced Coolers",
    desc: "From Pineapple Kulukky and Raw Mango Sarbath to Pineapple Chilli Soda and crisp Mint Lemon.",
    previewId: "pineapple-kulukky",
    previewName: "Pineapple Kulukky",
    previewImage: "/images/outlet/pineapple-kulukky-real.jpg",
  },
  {
    id: "desserts",
    icon: Coffee,
    title: "Shakes, Malbas & Sizzlers",
    desc: "Layered Mango & Strawberry Malbas, Fruit & Dry Fruit Faloodas, Pistachio Kunafa Shake, and skillet Sizzling Brownies.",
    previewId: "pistachio-kunafa",
    previewName: "Pistachio Kunafa Shake",
    previewImage: "/images/outlet/pistachio-kunafa-poster.jpg",
  },
  {
    id: "bites",
    icon: Utensils,
    title: "Rolls, Sandwiches & Fries",
    desc: "Kolkata-style Kathi Rolls, grilled sandwiches, Mexican fries, cheesy chilli fries, and burgers.",
    previewId: "kathi-roll",
    previewName: "Grilled Club Sandwich",
    previewImage: "/images/outlet/grilled-sandwich-real.jpg",
  },
];

export function Slide02Story() {
  const [activePillar, setActivePillar] = useState(0);
  const current = PILLARS[activePillar];

  return (
    <section
      id="story"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-gradient-to-b from-[#0B0D0B] via-[#0F1F17]/65 to-[#0B0D0B] py-24 sm:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Editorial Manifesto */}
        <div className="lg:col-span-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#A3E635]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
              02 / Brand Story &amp; Philosophy
            </span>
          </div>

          <TextReveal
            as="h2"
            className="font-display text-[clamp(2.2rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F7F6F1]"
          >
            One destination.
          </TextReveal>
          <TextReveal
            as="div"
            delay={0.08}
            className="font-serif text-[clamp(2.2rem,5vw,4.25rem)] font-medium italic leading-[1.04] text-[#F59E0B]"
          >
            Every craving in Salem.
          </TextReveal>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#A7AEA5] sm:text-lg"
          >
            <strong className="font-semibold text-[#F7F6F1]">
              {BUSINESS.legalName}
            </strong>{" "}
            brings together refreshing fruit beverages, thick dessert shakes,
            layered faloodas, sizzling brownies, crispy waffles, and savory quick
            bites in one vibrant Meyyanur Main Road space. Whether you drop in
            for a midday cooler or a late-evening hangout, everything is crafted
            to deliver bold flavour from first sip to final bite.
          </motion.p>

          {/* Interactive Pillar Selector */}
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isSelected = idx === activePillar;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onMouseEnter={() => setActivePillar(idx)}
                  onClick={() => setActivePillar(idx)}
                  className={cn(
                    "group flex w-full items-start gap-4 py-5 text-left transition-colors",
                    isSelected ? "text-[#F7F6F1]" : "text-[#A7AEA5] hover:text-[#F7F6F1]"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      isSelected
                        ? "border-[#A3E635] bg-[#A3E635]/15 text-[#A3E635]"
                        : "border-white/15 bg-white/[0.03] text-[#A7AEA5]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold tracking-tight">
                        {pillar.title}
                      </h3>
                      <span
                        className={cn(
                          "text-[10px] font-semibold uppercase tracking-[0.2em] transition-opacity",
                          isSelected ? "text-[#A3E635] opacity-100" : "opacity-0"
                        )}
                      >
                        Active
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#A7AEA5]">
                      {pillar.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Layered Studio Composition */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            {/* Soft back accent frame */}
            <div
              className="pointer-events-none absolute -right-4 -top-4 h-full w-full rounded-[2rem] border border-[#A3E635]/20 bg-[#0F1F17]/40"
              aria-hidden="true"
            />

            <motion.div
              key={current.id}
              initial={{ opacity: 0.4, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
            >
              <ProductPosterArt
                id={current.previewId}
                name={current.previewName}
                image={current.previewImage}
                className="h-full w-full"
              />
            </motion.div>

            {/* Floating verified location caption */}
            <div className="glass-panel absolute -bottom-5 left-4 right-4 flex items-center justify-between rounded-2xl px-4 py-3 sm:left-6 sm:right-auto sm:min-w-[260px]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A3E635]">
                  Meyyanur Main Rd
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#F7F6F1]">
                  Open from 10:30 AM – 11:30 PM
                </p>
              </div>
              <span className="rounded-full bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F7F6F1]">
                BJF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
