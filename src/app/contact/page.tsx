import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_CONTENT, CONTACT_META } from "@/data/contact";
import { LOCATIONS } from "@/data/locations";
import { SITE } from "@/data/site";
import { CallNowButton } from "@/components/CallNowButton";
import { HeroMotion, Reveal } from "@/components/MotionPrimitives";
import { RichText } from "@/components/RichText";
import {
  AuthorityExternalCard,
  CallerReadyBox,
  ProcessStepsSection,
} from "@/components/ContentBlocks";

export const metadata: Metadata = {
  title: CONTACT_META.title,
  description: CONTACT_META.description,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* PHONE-ONLY HERO — ZERO LEAD FORMS */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <HeroMotion className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/30">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-live-dot" />
                <span>{CONTACT_CONTENT.badge}</span>
              </div>
              <h1 className="font-display text-3xl font-extrabold sm:text-5xl leading-tight">
                {CONTACT_CONTENT.h1}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                {CONTACT_CONTENT.intro}
              </p>

              {/* Big direct phone dispatch card */}
              <div className="rounded-2xl border border-teal-500/40 bg-slate-900/90 p-6 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      Direct Local Dispatch — Speak With a Specialist Now
                    </p>
                    <p className="mt-1 flex items-center gap-2.5 font-display text-xl sm:text-2xl font-extrabold text-white">
                      <Phone className="h-5 w-5 text-amber-400" aria-hidden="true" />
                      <span>Tap Call Now for Instant Dispatch</span>
                    </p>
                  </div>
                  <CallNowButton variant="primary" />
                </div>
                <div className="flex flex-wrap items-center gap-4 border-t border-slate-800 pt-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-teal-400" aria-hidden="true" />
                    <span>{SITE.hours}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-teal-400" aria-hidden="true" />
                    <span>Zero Lead Forms • Plain-English Estimates</span>
                  </span>
                </div>
              </div>
            </HeroMotion>

            <HeroMotion delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-2xl">
                <img
                  src={CONTACT_CONTENT.heroImage.src}
                  alt={CONTACT_CONTENT.heroImage.alt}
                  className="h-72 w-full object-cover sm:h-96"
                />
              </div>
            </HeroMotion>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        {/* INTRO + INTERNAL/EXTERNAL LINKS */}
        <Reveal>
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 space-y-4 text-base leading-8 text-slate-700">
            <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Why We Answer Directly by Phone Instead of Slow Contact Forms
            </h2>
            {CONTACT_CONTENT.introBodyParagraphs.map((para, idx) => (
              <RichText key={idx} text={para} />
            ))}
          </section>
        </Reveal>

        {/* WHAT CALLERS SHOULD HAVE READY */}
        <CallerReadyBox />

        {/* WHEN TO CALL IMMEDIATELY */}
        <Reveal>
          <section className="rounded-3xl border border-amber-200 bg-amber-50/75 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900 mb-2">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Urgent Dispatch Indicators</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              When You Should Call Our Dispatch Line Right Away
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {CONTACT_CONTENT.whenToCallImmediately.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-white p-4 text-sm leading-relaxed text-slate-800"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-extrabold text-slate-950">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* 3 STEPS: WHAT HAPPENS NEXT */}
        <ProcessStepsSection
          title="What Happens Next After You Tap Call Now"
          subtitle="Simple, predictable 3-step phone response built for busy homeowners, tenants, and commercial facility managers."
          steps={CONTACT_CONTENT.whatHappensNext}
        />

        {/* INTERACTIVE RANCHO CUCAMONGA MAP + SERVICE AREA COVERAGE */}
        <Reveal>
          <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-6 py-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <h2 className="font-display text-lg font-extrabold text-slate-900">
                    Rancho Cucamonga Dispatch Map
                  </h2>
                </div>
                <a
                  href={SITE.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link text-xs inline-flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="flex-1 min-h-[360px] w-full bg-slate-100">
                <iframe
                  title="Rancho Cucamonga Mold Removal Service Map"
                  src={SITE.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[360px] w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-slate-900">
                  Local Service Coverage &amp; Dispatch Details
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Headquartered in Rancho Cucamonga (ZIP codes {SITE.serviceZipCodes.join(", ")}), our mobile
                  remediation vans serve all five neighboring western Inland Empire cities daily with zero extra
                  mileage fees:
                </p>
                <div className="flex flex-wrap gap-2">
                  {LOCATIONS.map((loc) => (
                    <Link key={loc.slug} href={`/locations/${loc.slug}`} className="body-link text-sm">
                      {loc.city}, {loc.state}
                    </Link>
                  ))}
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm text-slate-700">
                  <p>
                    <strong className="text-slate-900">Company:</strong> {SITE.brandName}
                  </p>
                  <p>
                    <strong className="text-slate-900">Direct Line:</strong>{" "}
                    <a href={SITE.phoneHref} className="body-link">
                      {SITE.ctaLabel}
                    </a>
                  </p>
                  <p>
                    <strong className="text-slate-900">Primary Hub:</strong> Rancho Cucamonga, CA 91730
                  </p>
                  <p>
                    <strong className="text-slate-900">Hours:</strong> 24/7 Emergency Phone Dispatch
                  </p>
                </div>
              </div>

              <div>
                <CallNowButton variant="full" />
              </div>
            </div>
          </section>
        </Reveal>

        <AuthorityExternalCard authorityKey="cslb" />
      </div>
    </>
  );
}
