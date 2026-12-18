import React from "react";
import { PhoneCall } from "lucide-react";
import { SITE } from "@/data/site";

export function MobileStickyCallBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 border-t border-slate-800 bg-slate-950/95 px-4 py-3 backdrop-blur-md shadow-2xl md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-live-dot" />
            <span>24/7 Local Dispatch</span>
          </div>
          <p className="truncate text-sm font-extrabold text-white">Free Phone Estimate</p>
        </div>
        <a
          href={SITE.phoneHref}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-600/35 active:scale-95 transition-transform"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>{SITE.ctaLabel}</span>
        </a>
      </div>
    </div>
  );
}
