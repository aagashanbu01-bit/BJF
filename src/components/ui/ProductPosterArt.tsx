"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductPosterArtProps {
  id: string;
  name: string;
  image?: string | null;
  className?: string;
  compact?: boolean;
}

interface ThemeSpec {
  bg: string;
  glow: string;
  liquidTop: string;
  liquidMid: string;
  liquidBot: string;
  rim: string;
  garnish: string;
  label: string;
  variant: "tall-glass" | "mug" | "parfait" | "skillet" | "roll" | "waffle" | "fries";
}

const THEMES: Record<string, ThemeSpec> = {
  "pistachio-kunafa": {
    bg: "radial-gradient(circle at 50% 38%, rgba(110,231,183,0.26), rgba(13,28,20,0.94) 55%, #090b09 100%)",
    glow: "#6EE7B7",
    liquidTop: "#D9F99D",
    liquidMid: "#34D399",
    liquidBot: "#065F46",
    rim: "#FDE68A",
    garnish: "#F59E0B",
    label: "Pistachio Cream · Kataifi Crunch",
    variant: "mug",
  },
  "m-pistachio-kunafa": {
    bg: "radial-gradient(circle at 50% 38%, rgba(110,231,183,0.26), rgba(13,28,20,0.94) 55%, #090b09 100%)",
    glow: "#6EE7B7",
    liquidTop: "#D9F99D",
    liquidMid: "#34D399",
    liquidBot: "#065F46",
    rim: "#FDE68A",
    garnish: "#F59E0B",
    label: "New Arrival",
    variant: "mug",
  },
  "pineapple-kulukky": {
    bg: "radial-gradient(circle at 52% 40%, rgba(163,230,53,0.28), rgba(32,30,10,0.92) 55%, #090b09 100%)",
    glow: "#A3E635",
    liquidTop: "#FEF08A",
    liquidMid: "#EAB308",
    liquidBot: "#65A30D",
    rim: "#A3E635",
    garnish: "#111827",
    label: "Spiced Citrus · Sabja",
    variant: "tall-glass",
  },
  "m-pineapple-kulukky": {
    bg: "radial-gradient(circle at 52% 40%, rgba(163,230,53,0.28), rgba(32,30,10,0.92) 55%, #090b09 100%)",
    glow: "#A3E635",
    liquidTop: "#FEF08A",
    liquidMid: "#EAB308",
    liquidBot: "#65A30D",
    rim: "#A3E635",
    garnish: "#111827",
    label: "Outlet Signature",
    variant: "tall-glass",
  },
  "mango-malba": {
    bg: "radial-gradient(circle at 48% 36%, rgba(245,158,11,0.32), rgba(36,22,8,0.94) 56%, #090b09 100%)",
    glow: "#F59E0B",
    liquidTop: "#FEF3C7",
    liquidMid: "#F59E0B",
    liquidBot: "#B45309",
    rim: "#FDE047",
    garnish: "#84CC16",
    label: "Alphonso · Custard · Cream",
    variant: "parfait",
  },
  "m-mango-malba": {
    bg: "radial-gradient(circle at 48% 36%, rgba(245,158,11,0.32), rgba(36,22,8,0.94) 56%, #090b09 100%)",
    glow: "#F59E0B",
    liquidTop: "#FEF3C7",
    liquidMid: "#F59E0B",
    liquidBot: "#B45309",
    rim: "#FDE047",
    garnish: "#84CC16",
    label: "40 Reviews",
    variant: "parfait",
  },
  "fruit-falooda": {
    bg: "radial-gradient(circle at 50% 40%, rgba(244,63,94,0.28), rgba(34,12,18,0.94) 56%, #090b09 100%)",
    glow: "#F43F5E",
    liquidTop: "#FFE4E6",
    liquidMid: "#FB7185",
    liquidBot: "#9F1239",
    rim: "#FDE68A",
    garnish: "#A3E635",
    label: "Rose Milk · Vermicelli · Fruits",
    variant: "parfait",
  },
  "m-fruit-falooda": {
    bg: "radial-gradient(circle at 50% 40%, rgba(244,63,94,0.28), rgba(34,12,18,0.94) 56%, #090b09 100%)",
    glow: "#F43F5E",
    liquidTop: "#FFE4E6",
    liquidMid: "#FB7185",
    liquidBot: "#9F1239",
    rim: "#FDE68A",
    garnish: "#A3E635",
    label: "63 Reviews",
    variant: "parfait",
  },
  "sizzling-brownie": {
    bg: "radial-gradient(circle at 50% 45%, rgba(217,119,6,0.28), rgba(24,14,10,0.96) 58%, #090b09 100%)",
    glow: "#D97706",
    liquidTop: "#FEF3C7",
    liquidMid: "#78350F",
    liquidBot: "#29120A",
    rim: "#F59E0B",
    garnish: "#FDE68A",
    label: "Cast-Iron Skillet · Hot Pour",
    variant: "skillet",
  },
  "m-sizzling-brownie": {
    bg: "radial-gradient(circle at 50% 45%, rgba(217,119,6,0.28), rgba(24,14,10,0.96) 58%, #090b09 100%)",
    glow: "#D97706",
    liquidTop: "#FEF3C7",
    liquidMid: "#78350F",
    liquidBot: "#29120A",
    rim: "#F59E0B",
    garnish: "#FDE68A",
    label: "Dine-in Highlight",
    variant: "skillet",
  },
  "kathi-roll": {
    bg: "radial-gradient(circle at 50% 45%, rgba(239,68,68,0.24), rgba(28,14,10,0.95) 58%, #090b09 100%)",
    glow: "#EF4444",
    liquidTop: "#FCD34D",
    liquidMid: "#EA580C",
    liquidBot: "#7C2D12",
    rim: "#A3E635",
    garnish: "#DC2626",
    label: "Flaky Wrap · Spiced Filling",
    variant: "roll",
  },
  "m-kathi-roll": {
    bg: "radial-gradient(circle at 50% 45%, rgba(239,68,68,0.24), rgba(28,14,10,0.95) 58%, #090b09 100%)",
    glow: "#EF4444",
    liquidTop: "#FCD34D",
    liquidMid: "#EA580C",
    liquidBot: "#7C2D12",
    rim: "#A3E635",
    garnish: "#DC2626",
    label: "19 Reviews",
    variant: "roll",
  },
  "m-fruit-waffle": {
    bg: "radial-gradient(circle at 50% 42%, rgba(245,158,11,0.26), rgba(28,18,12,0.95) 58%, #090b09 100%)",
    glow: "#F59E0B",
    liquidTop: "#FEF08A",
    liquidMid: "#D97706",
    liquidBot: "#78350F",
    rim: "#FB7185",
    garnish: "#6EE7B7",
    label: "29 Reviews",
    variant: "waffle",
  },
  "m-cheesy-chilli-fries": {
    bg: "radial-gradient(circle at 50% 45%, rgba(234,179,8,0.24), rgba(26,18,8,0.95) 58%, #090b09 100%)",
    glow: "#EAB308",
    liquidTop: "#FEF08A",
    liquidMid: "#F59E0B",
    liquidBot: "#B45309",
    rim: "#EF4444",
    garnish: "#A3E635",
    label: "Loaded · Spiced",
    variant: "fries",
  },
};

const DEFAULT_THEME: ThemeSpec = {
  bg: "radial-gradient(circle at 50% 40%, rgba(163,230,53,0.18), rgba(15,31,23,0.92) 58%, #090b09 100%)",
  glow: "#A3E635",
  liquidTop: "#D9F99D",
  liquidMid: "#84CC16",
  liquidBot: "#14532D",
  rim: "#FDE68A",
  garnish: "#F59E0B",
  label: "BJF Salem Selection",
  variant: "tall-glass",
};

/**
 * Renders the client's real image when present and loadable; otherwise renders
 * a bespoke dark-studio editorial vector visual with glass sheen, lighting halos,
 * and layered ingredient composition (zero broken images, zero fake stock photos).
 */
export function ProductPosterArt({
  id,
  name,
  image,
  className,
  compact = false,
}: ProductPosterArtProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const theme = THEMES[id] ?? DEFAULT_THEME;
  const gradId = `grad-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  if (image && !imgFailed) {
    return (
      <div className={cn("relative overflow-hidden bg-[#0B0D0B]", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={name}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden select-none",
        className
      )}
      style={{ background: theme.bg }}
      aria-label={`${name} studio campaign illustration`}
    >
      {/* Studio light ring */}
      <div
        className="pointer-events-none absolute h-[74%] w-[74%] rounded-full opacity-35 blur-3xl transition-transform duration-700 group-hover:scale-110"
        style={{ background: theme.glow }}
      />

      {/* Subtle architectural reticle */}
      <div className="pointer-events-none absolute inset-4 rounded-[inherit] border border-white/[0.06]" />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[28%]"
        style={{
          background:
            "linear-gradient(to top, rgba(6,8,6,0.92), rgba(6,8,6,0.2) 55%, transparent)",
        }}
      />

      {/* Bespoke studio SVG composition */}
      <svg
        viewBox="0 0 320 360"
        className={cn(
          "relative z-10 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]",
          compact ? "p-3" : "p-6"
        )}
        role="img"
        aria-label={name}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={theme.liquidTop} />
            <stop offset="48%" stopColor={theme.liquidMid} />
            <stop offset="100%" stopColor={theme.liquidBot} />
          </linearGradient>
          <linearGradient id={`${gradId}-sheen`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="22%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="78%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.28" />
          </linearGradient>
          <radialGradient id={`${gradId}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grounded plinth shadow */}
        <ellipse cx="160" cy="306" rx="92" ry="18" fill={`url(#${gradId}-shadow)`} />

        {/* Subtle orbit arc */}
        <ellipse
          cx="160"
          cy="192"
          rx="116"
          ry="34"
          fill="none"
          stroke={theme.glow}
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="4 6"
          transform="rotate(-14 160 192)"
        />

        {theme.variant === "skillet" ? (
          <g>
            {/* Wood board */}
            <ellipse cx="160" cy="252" rx="112" ry="30" fill="#3a2314" stroke="#5c3822" strokeWidth="2" />
            {/* Skillet */}
            <ellipse cx="160" cy="240" rx="92" ry="24" fill="#171717" stroke="#303030" strokeWidth="3" />
            {/* Brownie block */}
            <rect x="114" y="182" width="92" height="58" rx="8" fill="#2c150c" stroke="#4a2515" strokeWidth="1.5" />
            <path d="M114 196 Q160 186 206 196" fill="none" stroke="#5c2f1b" strokeWidth="2" />
            {/* Melting vanilla scoop */}
            <circle cx="160" cy="166" r="31" fill="#FEF3C7" />
            <path d="M132 174 Q142 198 156 184 T188 182" fill="#FEF3C7" />
            {/* Hot chocolate pour ribbon */}
            <path
              d="M168 48 C166 96, 160 112, 160 156"
              stroke="#451A03"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M166 48 C164 96, 159 112, 159 156"
              stroke="#92400E"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M136 164 Q160 150 184 166 Q165 180 144 178 Z"
              fill="#3b1605"
            />
            {/* Rising subtle steam wisps */}
            <path d="M108 188 C98 164, 118 148, 108 126" fill="none" stroke="#F7F6F1" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />
            <path d="M214 190 C224 162, 204 146, 214 122" fill="none" stroke="#F7F6F1" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : theme.variant === "roll" ? (
          <g>
            {/* Dark slate plate */}
            <ellipse cx="160" cy="252" rx="112" ry="26" fill="#181b18" stroke="rgba(255,255,255,0.08)" />
            {/* Two angled flaky kathi roll halves */}
            <g transform="rotate(-14 134 195)">
              <rect x="82" y="138" width="96" height="122" rx="22" fill="#E5B66E" stroke="#B7792F" strokeWidth="2" />
              <ellipse cx="130" cy="144" rx="46" ry="15" fill="#7C2D12" stroke="#FCD34D" strokeWidth="3" />
              <circle cx="116" cy="144" r="7" fill="#A3E635" opacity="0.85" />
              <circle cx="138" cy="142" r="8" fill="#EF4444" opacity="0.85" />
              <circle cx="150" cy="146" r="5" fill="#FEF08A" />
            </g>
            <g transform="rotate(14 190 212)">
              <rect x="148" y="150" width="94" height="118" rx="22" fill="#D9A357" stroke="#925A1E" strokeWidth="2" />
              <ellipse cx="195" cy="156" rx="44" ry="14" fill="#67230E" stroke="#FCD34D" strokeWidth="3" />
              <circle cx="184" cy="155" r="7" fill="#EF4444" />
              <circle cx="204" cy="157" r="7" fill="#A3E635" />
            </g>
            {/* Chutney drizzle bowl */}
            <ellipse cx="96" cy="264" rx="24" ry="10" fill="#121612" stroke="#A3E635" strokeOpacity="0.4" />
            <ellipse cx="96" cy="263" rx="18" ry="6" fill="#65A30D" />
          </g>
        ) : theme.variant === "waffle" ? (
          <g>
            <ellipse cx="160" cy="256" rx="112" ry="26" fill="#181b18" stroke="rgba(255,255,255,0.08)" />
            <polygon points="82,226 160,174 238,226 160,270" fill="#D97706" stroke="#FCD34D" strokeWidth="3" />
            <polygon points="104,226 160,188 216,226 160,256" fill="#92400E" opacity="0.55" />
            <circle cx="160" cy="176" r="32" fill="#FEF3C7" />
            <circle cx="136" cy="202" r="10" fill="#F43F5E" />
            <circle cx="188" cy="202" r="10" fill="#A3E635" />
            <circle cx="164" cy="144" r="6" fill="#F59E0B" />
          </g>
        ) : theme.variant === "fries" ? (
          <g>
            {/* Fries fan */}
            {[-42, -26, -12, 2, 16, 30, 44].map((x, idx) => (
              <rect
                key={idx}
                x={152 + x}
                y={114 + (idx % 3) * 14}
                width="16"
                height="110"
                rx="4"
                fill={idx % 2 === 0 ? "#FACC15" : "#EAB308"}
                transform={`rotate(${x * 0.35} ${160 + x} 210)`}
              />
            ))}
            {/* Stoneware bowl */}
            <path d="M90 198 L230 198 L208 286 Q160 298 112 286 Z" fill="#161816" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            {/* Melted cheese ribbons */}
            <path d="M96 198 Q128 228 156 206 T224 202" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
            <circle cx="132" cy="176" r="5" fill="#EF4444" />
            <circle cx="182" cy="184" r="5" fill="#A3E635" />
            <circle cx="156" cy="166" r="4" fill="#EF4444" />
          </g>
        ) : (
          /* Luxury Beverage Glass / Mug / Parfait */
          <g>
            {/* Mug handle when variant === mug */}
            {theme.variant === "mug" && (
              <path
                d="M214 148 C258 148, 258 242, 206 242"
                fill="none"
                stroke="rgba(247,246,241,0.34)"
                strokeWidth="12"
                strokeLinecap="round"
              />
            )}

            {/* Glass straw */}
            <rect
              x="176"
              y="38"
              width="9"
              height="145"
              rx="4.5"
              fill={theme.rim}
              opacity="0.88"
              transform="rotate(11 180 110)"
            />

            {/* Main glass body outline */}
            <path
              d={
                theme.variant === "parfait"
                  ? "M102 104 L218 104 L196 242 Q160 256 124 242 Z"
                  : "M104 96 L216 96 L202 288 Q160 302 118 288 Z"
              }
              fill="rgba(255,255,255,0.06)"
              stroke="rgba(247,246,241,0.38)"
              strokeWidth="2.5"
            />

            {/* Parfait stem */}
            {theme.variant === "parfait" && (
              <>
                <rect x="150" y="248" width="20" height="44" rx="6" fill="rgba(255,255,255,0.18)" />
                <ellipse cx="160" cy="296" rx="46" ry="11" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.3)" />
              </>
            )}

            {/* Liquid fill */}
            <path
              d={
                theme.variant === "parfait"
                  ? "M108 118 L212 118 L192 238 Q160 250 128 238 Z"
                  : "M110 118 L210 118 L197 281 Q160 293 123 281 Z"
              }
              fill={`url(#${gradId})`}
            />

            {/* Layered visual bands */}
            <ellipse
              cx="160"
              cy="118"
              rx={theme.variant === "parfait" ? 52 : 50}
              ry="10"
              fill={theme.liquidTop}
              opacity="0.95"
            />
            {theme.variant === "parfait" && (
              <circle cx="158" cy="100" r="24" fill="#FEF3C7" opacity="0.95" />
            )}

            {/* Suspended sabja / fruit / kunafa accents */}
            <circle cx="138" cy="156" r="4.5" fill={theme.garnish} opacity="0.82" />
            <circle cx="176" cy="176" r="3.5" fill={theme.garnish} opacity="0.72" />
            <circle cx="148" cy="204" r="5" fill={theme.rim} opacity="0.85" />
            <circle cx="178" cy="222" r="4" fill={theme.garnish} opacity="0.78" />
            <circle cx="136" cy="242" r="3.5" fill={theme.liquidTop} opacity="0.8" />
            <circle cx="168" cy="146" r="6" fill="rgba(255,255,255,0.22)" />

            {/* Glass reflection sheen overlay */}
            <path
              d={
                theme.variant === "parfait"
                  ? "M102 104 L218 104 L196 242 Q160 256 124 242 Z"
                  : "M104 96 L216 96 L202 288 Q160 302 118 288 Z"
              }
              fill={`url(#${gradId}-sheen)`}
            />

            {/* Rim highlight */}
            <ellipse
              cx="160"
              cy={theme.variant === "parfait" ? 104 : 96}
              rx={theme.variant === "parfait" ? 58 : 56}
              ry="9"
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="2"
            />

            {/* Condensation droplets */}
            <circle cx="122" cy="148" r="2.2" fill="#ffffff" opacity="0.65" />
            <circle cx="128" cy="166" r="1.6" fill="#ffffff" opacity="0.5" />
            <circle cx="192" cy="158" r="2" fill="#ffffff" opacity="0.55" />
            <circle cx="188" cy="196" r="1.5" fill="#ffffff" opacity="0.5" />

            {/* Subtle embossed bjf emblem on glass */}
            <circle
              cx="160"
              cy={theme.variant === "parfait" ? 190 : 210}
              r="18"
              fill="rgba(247,246,241,0.12)"
              stroke="rgba(247,246,241,0.4)"
              strokeWidth="1"
            />
            <text
              x="160"
              y={theme.variant === "parfait" ? 195 : 215}
              textAnchor="middle"
              fill="#F7F6F1"
              fillOpacity="0.88"
              fontSize="13"
              fontFamily="Georgia, serif"
              fontWeight="700"
            >
              bjf
            </text>
          </g>
        )}

        {/* Floating ambient citrus/spice beads */}
        <circle cx="62" cy="112" r="8" fill={theme.glow} opacity="0.35" />
        <circle cx="256" cy="96" r="5" fill={theme.rim} opacity="0.45" />
        <circle cx="268" cy="210" r="9" fill={theme.glow} opacity="0.22" />
        <circle cx="52" cy="228" r="5" fill={theme.rim} opacity="0.3" />
      </svg>

      {/* Discreet studio note */}
      {!compact && (
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F6F1]/55">
          <span>{theme.label}</span>
          <span className="rounded-full border border-white/15 bg-black/40 px-2 py-0.5 text-[9px] tracking-[0.16em]">
            Studio Visual
          </span>
        </div>
      )}
    </div>
  );
}
