"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MessageSquareQuote, Info } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import type { MenuCategoryId } from "@/types/brand";
import { ProductPosterArt } from "@/components/ui/ProductPosterArt";
import { TextReveal } from "@/components/motion/TextReveal";
import { formatPrice, cn } from "@/lib/utils";
import { BUSINESS } from "@/data/business";

export function Slide05Menu() {
  const [category, setCategory] = useState<MenuCategoryId>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch = category === "all" || item.category === category;
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  return (
    <section
      id="menu"
      className="relative w-full bg-[#0B0D0B] py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A3E635]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
                05 / Menu Directory
              </span>
            </div>
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1] tracking-[-0.03em] text-[#F7F6F1]"
            >
              Verified favourites.
            </TextReveal>
            <p className="mt-3 max-w-xl text-sm text-[#A7AEA5] sm:text-base">
              Curated directly from Salem customer highlights, outlet updates, and
              the official @juicy_salem bio.
            </p>
          </div>

          {/* Lightweight Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7AEA5]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search juices, malba, rolls..."
              aria-label="Search menu items"
              className="w-full rounded-full border border-white/15 bg-[#141914] py-3 pl-11 pr-4 text-sm text-[#F7F6F1] placeholder:text-[#A7AEA5]/65 focus:border-[#A3E635] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex gap-2 overflow-x-auto border-b border-white/10 pb-3 no-scrollbar">
          {MENU_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                  active ? "text-[#0B0D0B]" : "text-[#A7AEA5] hover:text-[#F7F6F1]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="menu-cat-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#A3E635]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Responsive Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#121612]/90 transition-colors hover:border-[#A3E635]/35"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <ProductPosterArt
                    id={item.id}
                    name={item.name}
                    image={item.image}
                    compact
                    className="h-full w-full"
                  />
                  {item.tag && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#0B0D0B]/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#A3E635] backdrop-blur-md">
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold leading-snug text-[#F7F6F1]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-semibold text-[#F59E0B] tabular-nums">
                        {formatPrice(item.priceInr)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A7AEA5]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[10px] text-[#A7AEA5]/80">
                    <span>{item.sourceNote}</span>
                    {item.reviewMentions && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#F59E0B] tabular-nums">
                        <MessageSquareQuote className="h-3 w-3" />
                        {item.reviewMentions}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-white/15 py-16 text-center">
            <p className="text-sm text-[#A7AEA5]">
              No menu items matched &ldquo;{query}&rdquo;.
            </p>
          </div>
        )}

        {/* Transparent pricing note */}
        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-xs leading-relaxed text-[#A7AEA5]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A3E635]" />
          <p>
            Exact dine-in prices are intentionally held as placeholders pending
            client confirmation of the official Salem price sheet. For live pricing
            or takeaway orders, call{" "}
            <a
              href={BUSINESS.phoneHref}
              className="font-semibold text-[#F7F6F1] underline decoration-[#A3E635]/60 underline-offset-4 hover:text-[#A3E635]"
            >
              {BUSINESS.phoneDisplay}
            </a>{" "}
            or check {BUSINESS.deliveryPartnerNote}.
          </p>
        </div>
      </div>
    </section>
  );
}
