"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { BrandLogo } from "./BrandLogo";
import { CallNowButton } from "./CallNowButton";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xs">
      {/* Top emergency phone strip */}
      <div className="bg-slate-950 text-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-live-dot" />
            <span className="font-medium">
              24/7 Local Dispatch • Rancho Cucamonga, Upland, Ontario, Fontana, Chino &amp; Chino Hills
            </span>
          </div>
          <a
            href={SITE.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 font-bold text-amber-300 underline decoration-amber-400 underline-offset-4 hover:text-amber-200"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Phone-Only Direct Dispatch — {SITE.ctaLabel}</span>
          </a>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const hasServicesMenu = item.href === "/services";
            const hasLocationsMenu = item.href === "/locations";
            const hasDropdown = hasServicesMenu || hasLocationsMenu;

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => hasDropdown && setOpenDropdown(item.href)}
                onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                    active
                      ? "bg-amber-100/90 text-teal-900 underline decoration-amber-500 decoration-2 underline-offset-4"
                      : "text-slate-700 hover:bg-slate-100 hover:text-teal-800"
                  }`}
                >
                  <span>{item.label}</span>
                  {hasDropdown && <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />}
                </Link>

                {/* Dropdown menus for Services (9 sub-pages) and Locations (5 sub-pages) */}
                {hasDropdown && openDropdown === item.href && (
                  <div className="absolute left-0 top-full pt-2 w-72 z-50">
                    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-slate-900/5">
                      <Link
                        href={item.href}
                        className="block rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-teal-800 bg-teal-50/70 hover:bg-amber-100 transition-colors mb-1"
                      >
                        {hasServicesMenu ? "All Mold Removal Services (Hub)" : "All Service Areas (Hub)"}
                      </Link>
                      <div className="grid grid-cols-1 gap-0.5">
                        {hasServicesMenu &&
                          SERVICES.map((svc) => (
                            <Link
                              key={svc.slug}
                              href={`/services/${svc.slug}`}
                              className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                                pathname === `/services/${svc.slug}`
                                  ? "bg-amber-100 text-teal-900 font-semibold underline decoration-amber-500 underline-offset-4"
                                  : "text-slate-700 hover:bg-amber-50 hover:text-teal-900"
                              }`}
                            >
                              {svc.name}
                            </Link>
                          ))}
                        {hasLocationsMenu &&
                          LOCATIONS.map((loc) => (
                            <Link
                              key={loc.slug}
                              href={`/locations/${loc.slug}`}
                              className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                                pathname === `/locations/${loc.slug}`
                                  ? "bg-amber-100 text-teal-900 font-semibold underline decoration-amber-500 underline-offset-4"
                                  : "text-slate-700 hover:bg-amber-50 hover:text-teal-900"
                              }`}
                            >
                              {loc.city}, {loc.state}
                            </Link>
                          ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="text-right leading-tight">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              24/7 Local Dispatch
            </p>
            <p className="text-xs font-bold text-teal-800">Free Phone Estimate</p>
          </div>
          <CallNowButton variant="compact" />
        </div>

        {/* Mobile menu toggle + quick call */}
        <div className="flex items-center gap-2 lg:hidden">
          <CallNowButton variant="compact" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="max-h-[75vh] overflow-y-auto px-4 py-4 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                      isActive(item.href)
                        ? "bg-amber-100 text-teal-900 underline decoration-amber-500 decoration-2 underline-offset-4"
                        : "bg-slate-50 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  9 Mold Services
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-2.5 py-1.5 text-sm text-teal-800 underline decoration-amber-400 underline-offset-4 hover:bg-amber-50"
                    >
                      {svc.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  5 Nearby Locations
                </p>
                <div className="flex flex-wrap gap-2">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900 underline decoration-amber-500 underline-offset-2"
                    >
                      {loc.city}, CA
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
