"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MessageSquareQuote,
  Info,
  ExternalLink,
  Flame,
} from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import type { DietaryType, MenuCategoryId, MenuItem } from "@/types/brand";
import { TextReveal } from "@/components/motion/TextReveal";
import { formatPrice, cn } from "@/lib/utils";
import { BUSINESS } from "@/data/business";

function DietaryBadge({ type }: { type: DietaryType }) {
  const color =
    type === "veg"
      ? "border-emerald-500 text-emerald-500 bg-emerald-500/10"
      : type === "egg"
      ? "border-amber-400 text-amber-400 bg-amber-400/10"
      : "border-red-500 text-red-500 bg-red-500/10";
  const dot =
    type === "veg"
      ? "bg-emerald-500"
      : type === "egg"
      ? "bg-amber-400"
      : "bg-red-500";
  const label =
    type === "veg" ? "Vegetarian" : type === "egg" ? "Contains Egg" : "Non-Vegetarian";

  return (
    <span
      title={label}
      aria-label={label}
      className={cn(
        "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border",
        color
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
    </span>
  );
}

export function Slide05Menu() {
  const [category, setCategory] = useState<MenuCategoryId>("all");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch = category === "all" || item.category === category;
      const dietMatch =
        dietFilter === "all" ||
        (dietFilter === "veg"
          ? item.dietary === "veg"
          : item.dietary === "non-veg" || item.dietary === "egg");
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.subCategory?.toLowerCase().includes(q) ?? false);
      return catMatch && dietMatch && textMatch;
    });
  }, [category, dietFilter, query]);

  const photoHighlights = useMemo(
    () => filtered.filter((item) => item.featured && item.image),
    [filtered]
  );

  // Group remaining items by subcategory (or category label when viewing "all")
  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of filtered) {
      const catLabel =
        MENU_CATEGORIES.find((c) => c.id === item.category)?.label ??
        item.category;
      const key =
        category === "all" ? catLabel : item.subCategory || catLabel;
      const arr = map.get(key) ?? [];
      arr.push(item);
      map.set(key, arr);
    }
    return Array.from(map.entries());
  }, [filtered, category]);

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
                05 / Complete Menu · 91 Verified Items
              </span>
            </div>
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1] tracking-[-0.03em] text-[#F7F6F1]"
            >
              The full BJF menu.
            </TextReveal>
            <p className="mt-3 max-w-2xl text-sm text-[#A7AEA5] sm:text-base">
              8 categories with verified Zomato Salem pricing — from fresh
              juices, Kulukky coolers &amp; thickshakes to Kolkata rolls,
              Faloodas, Malbas, waffles, pancakes &amp; Pistachio Kunafa crepes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS.zomatoOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F7F6F1] shadow-[0_0_24px_rgba(220,38,38,0.28)] transition hover:bg-[#EF4444]"
            >
              Order on Zomato
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Search + Dietary Filter Bar */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7AEA5]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search kunafa, kulukky, rolls, waffles..."
              aria-label="Search 91 menu items"
              className="w-full rounded-full border border-white/15 bg-[#141914] py-2.5 pl-11 pr-4 text-sm text-[#F7F6F1] placeholder:text-[#A7AEA5]/65 focus:border-[#A3E635] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            {(
              [
                { id: "all", label: "All" },
                { id: "veg", label: "Veg" },
                { id: "non-veg", label: "Egg / Non-Veg" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDietFilter(opt.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition",
                  dietFilter === opt.id
                    ? "border-[#A3E635] bg-[#A3E635]/15 text-[#A3E635]"
                    : "border-white/12 bg-white/[0.02] text-[#A7AEA5] hover:text-[#F7F6F1]"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto border-b border-white/10 pb-3 no-scrollbar">
          {MENU_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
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

        {/* Featured Photographed Highlights Row */}
        {photoHighlights.length > 0 && !query && (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {photoHighlights.slice(0, 4).map((item) => (
              <article
                key={`feat-${item.id}`}
                className="group overflow-hidden rounded-3xl border border-white/12 bg-[#121612] transition-colors hover:border-[#A3E635]/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0D0B]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image!}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#0B0D0B]/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#A3E635] backdrop-blur-md">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <DietaryBadge type={item.dietary} />
                      <h3 className="font-display text-sm font-semibold leading-snug text-[#F7F6F1]">
                        {item.name}
                      </h3>
                    </div>
                    <span className="shrink-0 font-display text-sm font-bold text-[#F59E0B] tabular-nums">
                      {formatPrice(item.priceInr)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Scannable Grouped Editorial Menu Grid */}
        <div className="mt-12 space-y-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${category}-${dietFilter}-${query}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              {grouped.map(([groupName, items]) => (
                <div key={groupName}>
                  <div className="mb-5 flex items-baseline justify-between border-b border-white/10 pb-2.5">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#F7F6F1] sm:text-2xl">
                      {groupName}
                    </h3>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3E635] tabular-nums">
                      {items.length} {items.length === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="group flex items-start justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-[#A3E635]/30 hover:bg-white/[0.04]"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <DietaryBadge type={item.dietary} />
                            <h4 className="font-display text-base font-semibold text-[#F7F6F1]">
                              {item.name}
                            </h4>
                            {item.isSpicy && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-red-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-red-400">
                                <Flame className="h-2.5 w-2.5" /> Spicy
                              </span>
                            )}
                            {item.tag && !item.isSpicy && (
                              <span className="rounded-full bg-[#A3E635]/12 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#A3E635]">
                                {item.tag}
                              </span>
                            )}
                            {item.reviewMentions && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#F59E0B] tabular-nums">
                                <MessageSquareQuote className="h-3 w-3" />
                                {item.reviewMentions}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#A7AEA5]">
                            {item.description}
                          </p>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="font-display text-base font-bold text-[#F7F6F1] tabular-nums">
                            {formatPrice(item.priceInr)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-white/15 py-16 text-center">
            <p className="text-sm text-[#A7AEA5]">
              No menu items matched &ldquo;{query}&rdquo;.
            </p>
          </div>
        )}

        {/* Transparent source + FSSAI note */}
        <div className="mt-12 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-xs leading-relaxed text-[#A7AEA5] sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A3E635]" />
            <p>
              Prices &amp; dietary labels sourced from BJF Salem&apos;s official{" "}
              <a
                href={BUSINESS.zomatoOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F7F6F1] underline decoration-[#A3E635]/60 underline-offset-4 hover:text-[#A3E635]"
              >
                Zomato Order Online
              </a>{" "}
              menu (linked via Google Maps). Dine-in pricing &amp; GST may vary
              slightly. Average cost: {BUSINESS.averageCost}.
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-white/12 bg-black/40 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F7F6F1]/80 tabular-nums">
            FSSAI · {BUSINESS.fssai}
          </span>
        </div>
      </div>
    </section>
  );
}
