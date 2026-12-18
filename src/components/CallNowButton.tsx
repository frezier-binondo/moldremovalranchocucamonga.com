import React from "react";
import { PhoneCall } from "lucide-react";
import { SITE } from "@/data/site";

interface CallNowButtonProps {
  variant?: "primary" | "dark" | "compact" | "full";
  showNumberBelow?: boolean;
  className?: string;
}

export function CallNowButton({
  variant = "primary",
  className = "",
}: CallNowButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 font-bold rounded-xl transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white px-7 py-3.5 text-base shadow-lg shadow-orange-600/25 hover:shadow-orange-500/40",
    dark: "bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-6 py-3.5 text-base shadow-md",
    compact:
      "bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white px-4 py-2.5 text-sm shadow-md shadow-orange-600/20",
    full: "w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white px-6 py-4 text-lg shadow-lg shadow-orange-600/30",
  };

  return (
    <div className={`inline-flex flex-col items-start ${variant === "full" ? "w-full" : ""}`}>
      <a
        href={SITE.phoneHref}
        aria-label={SITE.ctaLabel}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{SITE.ctaLabel}</span>
      </a>
    </div>
  );
}
