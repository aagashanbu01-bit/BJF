"use client";

import { useEffect, useState } from "react";
import { NAV_SECTIONS } from "@/data/business";
import { cn } from "@/lib/utils";

export function SlideProgressRail() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollPct(pct * 100);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );

    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {/* Top hairline global progress bar */}
      <div
        className="pointer-events-none fixed top-0 left-0 right-0 z-[55] h-[2px] bg-white/[0.04]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#A3E635] via-[#F59E0B] to-[#DC2626] transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Desktop Right Slide Rail */}
      <aside
        aria-label="Slide navigation"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {NAV_SECTIONS.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
              aria-label={`Jump to slide ${section.num}: ${section.label}`}
            >
              <span
                className={cn(
                  "text-[10px] font-medium uppercase tracking-[0.18em] transition-all duration-300",
                  isActive
                    ? "translate-x-0 text-[#A3E635] opacity-100"
                    : "translate-x-2 text-[#A7AEA5] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                )}
              >
                {section.num} · {section.label}
              </span>
              <span
                className={cn(
                  "block rounded-full transition-all duration-300",
                  isActive
                    ? "h-2 w-6 bg-[#A3E635] shadow-[0_0_12px_rgba(163,230,53,0.65)]"
                    : "h-1.5 w-1.5 bg-white/30 group-hover:bg-[#F7F6F1]"
                )}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
