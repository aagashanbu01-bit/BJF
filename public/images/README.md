# JUICY SALEM — Drop-In Client Asset Guide

Replace or add verified client-approved assets using the exact filenames below.
Once added, every slot updates automatically (no layout changes required).

## Currently Staged Studio Concept Visuals
- `fruit-waffle.jpg` (studio visual — replace with real client photo when approved)
- `cheesy-fries.jpg` (studio visual — replace with real client photo when approved)

## Drop-In Signature & Menu Product Photos (`.png` / `.jpg` / `.webp`)
- `pistachio-kunafa.png` — Pistachio Kunafa Shake (Nov 2026 New Arrival)
- `pineapple-kulukky.png` — Pineapple Kulukky
- `mango-malba.png` — Mango Malba
- `fruit-falooda.png` — Fruit Falooda
- `sizzling-brownie.png` — Sizzling Brownie with Ice Cream
- `kathi-roll.png` — Kolkata Chicken Kathi Roll

## Restaurant Atmosphere Photos & Video (`src/data/gallery.ts`)
Add files to `public/images/` and set `status: "verified"` + `image: "/images/<file>"`:
- Exterior Nighttime Storefront (`bjf` illuminated facade)
- Interior Service Counter & Digital Menu Boards
- Tableside Sizzling Brownie Pour (`MP4`/`WebM` reel)
- Cozy Cafe Dining Area
- Branded Glass Mugs & Green/White Wax Paper

## Official Logo
Drop vector SVG/PNG of the circular `bjf` emblem into `public/brand/` and swap into `src/components/ui/BjfMonogram.tsx`.
