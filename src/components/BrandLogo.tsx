import React from "react";
import Link from "next/link";
import { SITE } from "@/data/site";

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
    >
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 shadow-md ring-1 ring-amber-400/50 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path
            d="M18 3L5 8.5V17.5C5 25.4 10.5 31.8 18 34C25.5 31.8 31 25.4 31 17.5V8.5L18 3Z"
            stroke="#5EEAD4"
            strokeWidth="2"
            fill="rgba(15, 118, 110, 0.35)"
          />
          <path
            d="M10.5 22L12.5 13.5L18 17.5L23.5 13.5L25.5 22H10.5Z"
            fill="#F59E0B"
            stroke="#FEF3C7"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="12.5" cy="12" r="1.4" fill="#FEF3C7" />
          <circle cx="18" cy="14" r="1.4" fill="#FEF3C7" />
          <circle cx="23.5" cy="12" r="1.4" fill="#FEF3C7" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-sm sm:text-base font-extrabold tracking-tight ${
            dark ? "text-white" : "text-slate-900"
          }`}
        >
          {SITE.brandName}
        </span>
        <span
          className={`text-[11px] font-semibold uppercase tracking-wider ${
            dark ? "text-teal-300" : "text-teal-700"
          }`}
        >
          Rancho Cucamonga Mold Removal
        </span>
      </div>
    </Link>
  );
}
