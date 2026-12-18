import React from "react";
import Link from "next/link";
import { Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { BrandLogo } from "./BrandLogo";
import { CallNowButton } from "./CallNowButton";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        {/* Top grid: Brand + Services + Locations + Visible Embedded Map */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Phone-only CTA */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-slate-400">
              Dedicated local mold removal, IICRC S520 remediation, thermal inspection, and accredited lab testing
              serving Rancho Cucamonga and the western Inland Empire. Phone-only dispatch—no lead forms, straight
              answers, rapid local arrival.
            </p>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-live-dot" />
                <span>Direct Phone Estimates — Zero Forms</span>
              </div>
              <p className="flex items-center gap-2 text-base font-extrabold text-white">
                <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>24/7 Rancho Cucamonga Dispatch</span>
              </p>
              <CallNowButton variant="primary" />
              <div className="flex items-start gap-2 pt-1 text-xs text-slate-400">
                <Clock className="h-4 w-4 shrink-0 text-teal-400 mt-0.5" aria-hidden="true" />
                <span>{SITE.hours}</span>
              </div>
            </div>
          </div>

          {/* 9 Services Silo Links */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Mold Removal Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services"
                  className="text-amber-300 font-semibold underline decoration-amber-400 underline-offset-4 hover:text-white"
                >
                  All Mold Removal Services
                </Link>
              </li>
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-slate-300 underline decoration-teal-600/80 underline-offset-4 hover:text-amber-300 hover:decoration-amber-400 transition-colors"
                  >
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Navigation */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Nearby Locations
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/locations"
                    className="text-amber-300 font-semibold underline decoration-amber-400 underline-offset-4 hover:text-white"
                  >
                    All Service Areas
                  </Link>
                </li>
                {LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="text-slate-300 underline decoration-teal-600/80 underline-offset-4 hover:text-amber-300 hover:decoration-amber-400 transition-colors"
                    >
                      {loc.city}, {loc.state}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
                Quick Pages
              </h2>
              <ul className="space-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-amber-300 underline decoration-slate-700 hover:decoration-amber-400 underline-offset-4 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Always-Visible Rancho Cucamonga Google Map */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-xl">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    Rancho Cucamonga Service Map
                  </span>
                </div>
                <a
                  href={SITE.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 underline decoration-amber-400 underline-offset-2 hover:text-white"
                >
                  <span>Open Map</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <div className="relative h-64 w-full bg-slate-800">
                <iframe
                  title="Rancho Cucamonga CA Mold Removal Service Area Map"
                  src={SITE.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="px-4 py-3 text-xs text-slate-400 flex items-center justify-between gap-2">
                <span>Serving ZIPs {SITE.serviceZipCodes.join(", ")}</span>
                <a
                  href={SITE.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 underline decoration-teal-400 underline-offset-2 hover:text-amber-300 shrink-0"
                >
                  Google Maps Pin
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0" aria-hidden="true" />
            <span>
              © {new Date().getFullYear()} {SITE.brandName} — Mold Removal &amp; Remediation in Rancho Cucamonga, CA.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/sitemap.xml" className="hover:text-amber-300 underline underline-offset-4">
              Sitemap
            </Link>
            <a
              href="https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 underline underline-offset-4"
            >
              EPA Mold Guide
            </a>
            <a
              href="https://www.cslb.ca.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 underline underline-offset-4"
            >
              CSLB License Check
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
