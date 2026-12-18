import React from "react";
import Link from "next/link";
import { SITE } from "@/data/site";

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 shadow-md ring-1 ring-teal-400/40 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M18 3L5 8.5V17.5C5 25.4 10.5 31.8 18 34C25.5 31.8 31 25.4 31 17.5V8.5L18 3Z"
            stroke="#5EEAD4"
            strokeWidth="2.2"
            fill="rgba(15, 118, 110, 0.35)"
          />
          <path
            d="M12.5 18.5L16.2 22.2L24 14.2"
            stroke="#FBBF24"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span
        className={`font-display text-base sm:text-lg font-extrabold tracking-tight leading-tight ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {SITE.brandName}
      </span>
    </Link>
  );
}
