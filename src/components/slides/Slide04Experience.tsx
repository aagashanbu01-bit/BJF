"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BeverageFlavor } from "@/components/three/BeverageGlassModel";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(163,230,53,0.22),transparent_70%)] blur-2xl animate-pulse" />
    </div>
  ),
});

const FLAVOR_OPTIONS: {
  id: BeverageFlavor;
  label: string;
  sub: string;
  dot: string;
}[] = [
  {
    id: "kulukky",
    label: "Pineapple Kulukky",
    sub: "Golden Citrus · Sabja",
    dot: "#A3E635",
  },
  {
    id: "kunafa",
    label: "Pistachio Kunafa",
    sub: "Emerald Cream · Crunch",
    dot: "#6EE7B7",
  },
  {
    id: "falooda",
    label: "Fruit Falooda",
    sub: "Rose Milk · Layers",
    dot: "#F43F5E",
  },
];

const BEATS = [
  {
    num: "01",
    title: "The Chilled Vessel",
    body: "Thick optical glass silhouette framed by instanced micro-condensation droplets and the embossed circular bjf seal.",
  },
  {
    num: "02",
    title: "Exploded Flavour Orbit",
    body: "As you scroll, citrus wheels, crystal ice, and suspended seeds expand radially around the luminous multi-layer core.",
  },
  {
    num: "03",
    title: "Liquid Splash Finish",
    body: "A sculptural liquid ribbon sweeps smoothly around the glass while studio softbox highlights catch every curve.",
  },
];

export function Slide04Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [activeBeat, setActiveBeat] = useState(0);
  const [flavor, setFlavor] = useState<BeverageFlavor>("kunafa");
  const [userLockedFlavor, setUserLockedFlavor] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const nextBeat = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
          setActiveBeat(nextBeat);

          if (!userLockedFlavor) {
            const autoFlavor: BeverageFlavor =
              self.progress < 0.34
                ? "kulukky"
                : self.progress < 0.68
                ? "kunafa"
                : "falooda";
            setFlavor(autoFlavor);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [userLockedFlavor]);

  const handleFlavorClick = (next: BeverageFlavor) => {
    setUserLockedFlavor(true);
    setFlavor(next);
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-[#0B0D0B] via-[#0F1F17]/80 to-[#0B0D0B] lg:h-[240svh]"
    >
      <div className="sticky top-0 flex min-h-[100svh] w-full flex-col justify-center overflow-hidden py-20 lg:h-[100svh] lg:py-0">
        {/* Ambient shifting radial glow */}
        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background:
              flavor === "kulukky"
                ? "radial-gradient(ellipse 46% 52% at 50% 50%, rgba(163,230,53,0.16), transparent 72%)"
                : flavor === "kunafa"
                ? "radial-gradient(ellipse 46% 52% at 50% 50%, rgba(110,231,183,0.16), transparent 72%)"
                : "radial-gradient(ellipse 46% 52% at 50% 50%, rgba(244,63,94,0.16), transparent 72%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Narrative Beats */}
          <div className="lg:col-span-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A3E635]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
                04 / 3D Product Lab
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F7F6F1]">
              Scroll inside
              <span className="block font-serif font-medium italic text-[#A3E635]">
                every layer.
              </span>
            </h2>

            <div className="mt-7 space-y-3">
              {BEATS.map((beat, idx) => {
                const active = idx === activeBeat;
                return (
                  <div
                    key={beat.num}
                    className={cn(
                      "rounded-2xl border p-4 transition-all duration-500",
                      active
                        ? "border-[#A3E635]/40 bg-white/[0.06] opacity-100"
                        : "border-white/5 bg-white/[0.015] opacity-55"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-xs font-bold text-[#A3E635] tabular-nums">
                        {beat.num}
                      </span>
                      <h3 className="font-display text-sm font-semibold text-[#F7F6F1]">
                        {beat.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A7AEA5]">
                      {beat.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Interactive 3D Stage */}
          <div className="relative h-[390px] w-full sm:h-[460px] lg:col-span-5 lg:h-[600px]">
            <HeroCanvas flavor={flavor} scrollProgressRef={progressRef} />
          </div>

          {/* Right Flavor Switcher */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A7AEA5]">
              Preview Signature Pour
            </p>
            {FLAVOR_OPTIONS.map((opt) => {
              const selected = opt.id === flavor;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleFlavorClick(opt.id)}
                  className={cn(
                    "group flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all",
                    selected
                      ? "border-white/30 bg-white/[0.09] shadow-[0_12px_36px_rgba(0,0,0,0.4)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  )}
                >
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full ring-4 ring-white/[0.06]"
                    style={{ backgroundColor: opt.dot }}
                  />
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F7F6F1]">
                      {opt.label}
                    </p>
                    <p className="text-[11px] text-[#A7AEA5]">{opt.sub}</p>
                  </div>
                </button>
              );
            })}
            <p className="mt-2 text-[10px] leading-relaxed text-[#A7AEA5]/75">
              Real-time WebGL vessel with custom gradient liquid shader. Ready to
              swap with client-scanned GLB assets anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
