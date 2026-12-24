import type { GallerySlot } from "@/types/brand";

/**
 * Atmosphere gallery slots strictly reserved for verified, client-approved
 * photographs & videos of Bangalore Juicy & Foods (BJF), Salem.
 * Never substitute unrelated stock restaurant interiors.
 */
export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: "ext-night",
    title: "Nighttime Storefront Facade",
    subtitle: "Illuminated circular bjf blade sign, LED curtain facade & Meyyanur Main Rd entrance",
    aspect: "wide",
    status: "placeholder",
    assetNote: "Client Photo Required · High-res Exterior (Night)",
  },
  {
    id: "interior-counter",
    title: "Service Counter & Digital Menu Boards",
    subtitle: "Blue-and-white geometric tiled counter beneath circular red-and-white ceiling rings",
    aspect: "square",
    status: "placeholder",
    assetNote: "Client Photo Required · Interior Counter",
  },
  {
    id: "sizzling-pour",
    title: "Tableside Sizzling Brownie Pour",
    subtitle: "Hot chocolate ribbon poured live onto cast-iron skillet brownie & vanilla ice cream",
    aspect: "tall",
    status: "placeholder",
    assetNote: "Client Video Required · MP4/WebM (0:22 reel)",
  },
  {
    id: "dining-space",
    title: "Cozy Cafe Dining Area",
    subtitle: "Clean white & grey interior accented with red-and-white seating",
    aspect: "square",
    status: "placeholder",
    assetNote: "Client Photo Required · Dining Space",
  },
  {
    id: "packaging-craft",
    title: "Branded Serving Ware & Wax Paper",
    subtitle: "Stamped bjf glass mugs for Kulukky coolers & green-and-white sandwich wraps",
    aspect: "wide",
    status: "placeholder",
    assetNote: "Client Photo Required · Packaging & Preparation",
  },
];
