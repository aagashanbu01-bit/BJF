"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin, Phone, Instagram } from "lucide-react";
import { BjfMonogram } from "@/components/ui/BjfMonogram";
import { BUSINESS } from "@/data/business";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#story", label: "Story", num: "02" },
  { href: "#signatures", label: "Signatures", num: "03" },
  { href: "#experience", label: "3D Lab", num: "04" },
  { href: "#menu", label: "Menu", num: "05" },
  { href: "#atmosphere", label: "Atmosphere", num: "06" },
  { href: "#visit", label: "Visit", num: "08" },
];

export function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex w-full items-center justify-between rounded-full px-3.5 py-2 transition-all duration-500 sm:px-5",
              scrolled
                ? "glass-panel bg-[#0B0D0B]/75 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
                : "bg-transparent"
            )}
          >
            {/* Brand Lockup */}
            <a
              href="#hero"
              className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] rounded-full pr-2"
            >
              <BjfMonogram size="sm" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F7F6F1] transition-colors group-hover:text-[#A3E635]">
                  {BUSINESS.brandShort}
                </span>
                <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-[#A7AEA5] hidden sm:block">
                  Bangalore Juicy &amp; Foods
                </span>
              </span>
            </a>

            {/* Desktop Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 lg:flex"
            >
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.16em] text-[#A7AEA5] transition-colors hover:text-[#F7F6F1]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden items-center gap-2.5 lg:flex">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7F6F1] transition hover:border-[#A3E635]/60 hover:text-[#A3E635]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call
              </a>
              <a
                href={BUSINESS.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#A3E635] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B0D0B] transition hover:bg-[#BEF264]"
              >
                <MapPin className="h-3.5 w-3.5" />
                Directions
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#141914]/80 text-[#F7F6F1] lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0D0B]/98 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-baseline justify-between border-b border-white/10 pb-3 font-display text-3xl font-semibold tracking-tight text-[#F7F6F1] active:text-[#A3E635]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-medium tracking-[0.2em] text-[#A3E635]">
                    {link.num}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[#A7AEA5]">
                {BUSINESS.addressLine1}, {BUSINESS.addressLine2}
                <br />
                {BUSINESS.cityRegion}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#A3E635] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0B0D0B]"
                >
                  <MapPin className="h-4 w-4" />
                  Directions
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F6F1]"
                >
                  <Phone className="h-4 w-4" />
                  Call Outlet
                </a>
              </div>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#A7AEA5]"
              >
                <Instagram className="h-4 w-4 text-[#A3E635]" />
                {BUSINESS.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
