"use client";

import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { BUSINESS, OPENING_HOURS } from "@/data/business";
import { TextReveal } from "@/components/motion/TextReveal";

export function Slide08Location() {
  return (
    <section
      id="visit"
      className="relative w-full bg-gradient-to-b from-[#0B0D0B] via-[#0F1F17]/55 to-[#0B0D0B] py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#A3E635]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3E635]">
              08 / Location &amp; Visit Us
            </span>
          </div>
          <TextReveal
            as="h2"
            className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1] tracking-[-0.03em] text-[#F7F6F1]"
          >
            Find us in Salem.
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Embedded Google Map */}
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#121612] lg:col-span-7">
            <div className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[540px]">
              <iframe
                title="Bangalore Juicy & Foods (BJF) Salem Google Map"
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[0.2] contrast-[1.08] brightness-[0.9]"
                allowFullScreen
              />
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0B0D0B]/90 p-3.5 backdrop-blur-xl">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3E635]">
                  Plus Code · {BUSINESS.plusCode}
                </p>
                <p className="text-xs font-medium text-[#F7F6F1] tabular-nums">
                  {BUSINESS.coordinates.lat}, {BUSINESS.coordinates.lng}
                </p>
              </div>
              <a
                href={BUSINESS.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B0D0B] transition hover:bg-[#BEF264]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Visit Card */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#F7F6F1]">
                  {BUSINESS.legalName}
                </h3>
                <div className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-[#A7AEA5]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A3E635]" />
                  <p>
                    {BUSINESS.addressLine1}
                    <br />
                    {BUSINESS.addressLine2}
                    <br />
                    {BUSINESS.cityRegion}
                  </p>
                </div>
              </div>

              {/* Facilities Chips */}
              <div className="flex flex-wrap gap-2">
                {BUSINESS.facilities.map((fac) => (
                  <span
                    key={fac}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-[#F7F6F1]/85"
                  >
                    <CheckCircle2 className="h-3 w-3 text-[#A3E635]" />
                    {fac}
                  </span>
                ))}
              </div>

              {/* Contact */}
              <div className="border-t border-white/10 pt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A7AEA5]">
                  Direct Contact &amp; Online Ordering
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#F7F6F1] transition hover:border-[#A3E635] hover:text-[#A3E635] tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#A3E635]" />
                    {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#F7F6F1] transition hover:border-[#6EE7B7] hover:text-[#6EE7B7]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#6EE7B7]" />
                    WhatsApp
                  </a>
                  <a
                    href={BUSINESS.zomatoOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-4 py-2 text-xs font-bold text-[#F7F6F1] transition hover:bg-[#EF4444]"
                  >
                    Order on Zomato ({BUSINESS.zomatoRating}★)
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="border-t border-white/10 pt-4">
                <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A7AEA5]">
                  <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Opening Hours
                </div>
                <dl className="space-y-2 text-xs">
                  {OPENING_HOURS.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-start justify-between gap-2 border-b border-white/[0.05] pb-1.5"
                    >
                      <dt className="font-medium text-[#F7F6F1]/85">{row.day}</dt>
                      <dd className="text-right text-[#A7AEA5] tabular-nums">
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2.5 text-[10px] text-[#A7AEA5]/80 tabular-nums">
                  Avg cost: {BUSINESS.averageCost} · FSSAI Lic. {BUSINESS.fssai}
                </p>
              </div>
            </div>

            <a
              href={BUSINESS.googleMapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F7F6F1] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0D0B] transition hover:bg-[#A3E635]"
            >
              Open Google Maps Listing
              <Navigation className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
