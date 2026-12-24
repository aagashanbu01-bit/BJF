import type { OpeningHour, ReviewSnippet } from "@/types/brand";

/**
 * Verified business details for Bangalore Juicy & Foods (BJF), Salem.
 * Sources:
 *  - Exact Google Maps short link: https://maps.app.goo.gl/7GewFGPw1HpY1CPNA?g_st=aw
 *  - Official Instagram: @juicy_salem
 *  - Linked Zomato Salem listing (from Google Maps "Order online")
 */
export const BUSINESS = {
  brandShort: "JUICY SALEM",
  brandMonogram: "bjf",
  legalName: "Bangalore Juicy & Foods (BJF)",
  instagramHandle: "@juicy_salem",
  instagramUrl: "https://www.instagram.com/juicy_salem/",
  tagline: "Taste the freshness in every sip and bite!",
  categoryLabel: "Juice Shop · Shakes · Rolls · Desserts · Fast Food",
  addressLine1: "No. 247/2-A1, Meyyanur Main Rd",
  addressLine2: "State Bank Colony, Alagapuram Periyaputhur",
  cityRegion: "Salem, Tamil Nadu 636004",
  fullAddress:
    "No. 247/2-A1, Meyyanur Main Rd, State Bank Colony, Alagapuram Periyaputhur, Salem, Tamil Nadu 636004",
  plusCode: "M4FH+65 Salem, Tamil Nadu",
  coordinates: {
    lat: 11.6730756,
    lng: 78.1279981,
  },
  googleMapsShortUrl: "https://maps.app.goo.gl/7GewFGPw1HpY1CPNA?g_st=aw",
  googleMapsPlaceUrl:
    "https://www.google.com/maps/place/Bangalore+Juicy+%26+Foods+(BJF)/@11.6730756,78.1279981,17z/data=!3m1!4b1!4m6!3m5!1s0x3babf1058b702787:0x73849be17ac0dbbd!8m2!3d11.6730756!4d78.1279981!16s%2Fg%2F11lym7yhx4?entry=ttu",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=11.6730756,78.1279981",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=11.6730756,78.1279981&z=16&output=embed",
  zomatoOrderUrl:
    "https://www.zomato.com/salem/bangalore-juicy-foods-2-suramangalam/order",
  zomatoMenuUrl:
    "https://www.zomato.com/salem/bangalore-juicy-foods-2-suramangalam/menu",
  zomatoRating: 4.3,
  zomatoReviewCount: 498,
  averageCost: "₹300 for two (approx.)",
  fssai: "12424018001493",
  facilities: [
    "Indoor Seating",
    "Takeaway",
    "Home Delivery",
    "Digital Payments",
    "Lunch & Dinner",
  ],
  phoneDisplay: "+91 96777 86874",
  phoneHref: "tel:+919677786874",
  whatsappHref:
    "https://wa.me/919677786874?text=Hi%20Bangalore%20Juicy%20%26%20Foods%20Salem!",
  rating: 4.6,
  reviewCount: 1502,
  ratingBreakdown: [
    { stars: 5, count: 1163 },
    { stars: 4, count: 230 },
    { stars: 3, count: 47 },
    { stars: 2, count: 18 },
    { stars: 1, count: 44 },
  ],
  deliveryPartnerNote: "Zomato Delivery (₹40–₹60 fee · 30–40 min)",
  totalMapsMediaCount: 584,
  agencyCredit: {
    name: "EPINO SOLUTIONS",
    enabled: true,
  },
} as const;

export const OPENING_HOURS: OpeningHour[] = [
  { day: "Monday", hours: "10:30 AM – 11:30 PM" },
  { day: "Tuesday", hours: "10:30 AM – 11:30 PM" },
  { day: "Wednesday", hours: "10:30 AM – 11:30 PM" },
  { day: "Thursday", hours: "10:30 AM – 11:30 PM" },
  {
    day: "Friday",
    hours: "10:45 AM – 12:15 PM, 2:30 – 11:30 PM",
    note: "Regular Friday schedule via Zomato (holiday hours may differ)",
  },
  { day: "Saturday", hours: "10:30 AM – 11:30 PM" },
  { day: "Sunday", hours: "10:30 AM – 11:30 PM" },
];

export const VERIFIED_REVIEW_SNIPPETS: ReviewSnippet[] = [
  {
    id: "rev-1",
    author: "Google Reviewer",
    quote: "Spicy chicken roll amazing, nice atmosphere, good service.",
    context: "Featured on Google Maps",
    rating: 5,
  },
  {
    id: "rev-2",
    author: "Google Reviewer",
    quote: "Yummy chicken roll and crispy waffles served here.",
    context: "Featured on Google Maps",
    rating: 5,
  },
  {
    id: "rev-3",
    author: "Google Reviewer",
    quote: "Mexican fries with pineapple chilli soda is heaven.",
    context: "Featured on Google Maps",
    rating: 5,
  },
  {
    id: "rev-4",
    author: "Google Reviewer",
    quote: "Kulukki sarbath, Kolkata kathi roll, and cozy neat ambience.",
    context: "Google Maps Reviews",
    rating: 5,
  },
];

export const NAV_SECTIONS = [
  { id: "hero", label: "Intro", num: "01" },
  { id: "story", label: "Story", num: "02" },
  { id: "signatures", label: "Signatures", num: "03" },
  { id: "experience", label: "3D Lab", num: "04" },
  { id: "menu", label: "Menu", num: "05" },
  { id: "atmosphere", label: "Atmosphere", num: "06" },
  { id: "highlights", label: "Why BJF", num: "07" },
  { id: "visit", label: "Visit", num: "08" },
  { id: "contact", label: "Connect", num: "09" },
] as const;
