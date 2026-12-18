import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Star } from "lucide-react";
import {
  HOME_FAQS,
  HOME_HERO,
  HOME_META,
  HOME_PROCESS,
  HOME_REVIEWS,
  HOME_SECTIONS,
} from "@/data/home";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { SITE } from "@/data/site";
import { CallNowButton } from "@/components/CallNowButton";
import { HeroMotion, HoverCard, Reveal } from "@/components/MotionPrimitives";
import {
  AuthorityExternalCard,
  CallerReadyBox,
  PhoneCtaBanner,
  ProcessStepsSection,
  SectionList,
} from "@/components/ContentBlocks";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: HOME_META.title,
  description: HOME_META.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(20,184,166,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(245,158,11,0.14),_transparent_50%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <HeroMotion className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-live-dot" />
                <span>{HOME_HERO.badge}</span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.12]">
                {HOME_HERO.h1}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
                {HOME_HERO.intro}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <CallNowButton variant="primary" showNumberBelow />
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-bold text-white hover:border-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span>Explore 9 Mold Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-4 sm:grid-cols-2">
                {HOME_HERO.trustHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </HeroMotion>

            <HeroMotion delay={0.12} className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
                <img
                  src={HOME_HERO.image.src}
                  alt={HOME_HERO.image.alt}
                  className="h-72 w-full object-cover sm:h-96"
                />
                <div className="border-t border-slate-800 bg-slate-900/95 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                        Phone-Only Fast Response
                      </p>
                      <p className="mt-0.5 text-base font-extrabold text-white">
                        24/7 Local Dispatch
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>IICRC Guided</span>
                    </div>
                  </div>
                </div>
              </div>
            </HeroMotion>
          </div>
        </div>
      </section>

      {/* MAIN BODY CONTAINER */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* 9 SPECIALIZED SERVICES SILO GRID */}
        <section id="services-overview">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-8">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Complete Local Mold Silo
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
                  Specialized Mold Removal &amp; Remediation Services in Rancho Cucamonga
                </h2>
                <p className="mt-2 text-slate-600">
                  Every leak pathway and building surface demands a targeted approach. Explore our pillar{" "}
                  <Link href="/services" className="body-link">
                    mold removal in Rancho Cucamonga
                  </Link>{" "}
                  guide or jump straight to the exact specialty you need below.
                </p>
              </div>
              <Link href="/services" className="body-link text-sm shrink-0">
                View All 9 Services →
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.slug} delay={idx * 0.03}>
                <HoverCard className="h-full">
                  <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-teal-500/60 hover:shadow-md transition-all">
                    <div className="h-44 overflow-hidden bg-slate-100">
                      <img
                        src={svc.heroImage.src}
                        alt={svc.heroImage.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                        {svc.heroBadge}
                      </span>
                      <h3 className="mt-1.5 font-display text-lg font-extrabold text-slate-900">
                        <Link
                          href={`/services/${svc.slug}`}
                          className="hover:text-teal-800 transition-colors"
                        >
                          {svc.name}
                        </Link>
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                        {svc.heroIntro}
                      </p>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href={`/services/${svc.slug}`}
                          className="body-link text-sm inline-flex items-center gap-1"
                        >
                          <span>{svc.shortName} Details</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6-STEP PROCESS */}
        <ProcessStepsSection
          title="How Our Rancho Cucamonga Mold Removal Process Works"
          subtitle="Six disciplined phases aligned with IICRC S520 building science: isolate the hazard, filter the air, remove colonized porous materials, and verify complete dryness."
          steps={HOME_PROCESS}
        />

        {/* LONG-FORM LOCALLY OPTIMIZED CONTENT SECTIONS */}
        <SectionList sections={HOME_SECTIONS} alternating />

        {/* CALLER-READY PHONE CHECKLIST */}
        <CallerReadyBox />

        {/* 5 NEARBY MARKET LOCATIONS */}
        <section id="nearby-markets">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-8">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Western Inland Empire Coverage
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
                  Nearby Cities We Serve Daily From Rancho Cucamonga
                </h2>
                <p className="mt-2 text-slate-600">
                  Fast mobile dispatch with zero extra travel fees across all five neighboring markets—view our full{" "}
                  <Link href="/locations" className="body-link">
                    service areas
                  </Link>{" "}
                  hub or select your city below.
                </p>
              </div>
              <Link href="/locations" className="body-link text-sm shrink-0">
                All Service Areas →
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {LOCATIONS.map((loc, idx) => (
              <Reveal key={loc.slug} delay={idx * 0.04}>
                <HoverCard className="h-full">
                  <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-teal-500/60 transition-all">
                    <div className="h-32 overflow-hidden bg-slate-100">
                      <img
                        src={loc.heroImage.src}
                        alt={loc.heroImage.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center gap-1.5 text-teal-700">
                        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <h3 className="font-display text-base font-extrabold text-slate-900">
                          {loc.city}, {loc.state}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-amber-700">
                        {loc.responseTime}
                      </p>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-3">
                        {loc.housingAngle}
                      </p>
                      <div className="mt-3 pt-2 border-t border-slate-100">
                        <Link
                          href={`/locations/${loc.slug}`}
                          className="body-link text-xs inline-flex items-center gap-1"
                        >
                          <span>Mold Removal {loc.city}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* LOCAL CUSTOMER STORIES */}
        <section id="local-reviews">
          <Reveal>
            <div className="mb-8 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Proven Local Outcomes
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                What Rancho Cucamonga Property Owners Say After Calling Us
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_REVIEWS.map((rev, idx) => (
              <Reveal key={rev.name} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div className="flex items-center gap-1 text-amber-500 mb-3" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-slate-700 italic">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <p className="font-display text-sm font-bold text-slate-900">{rev.name}</p>
                    <p className="text-xs text-slate-500">
                      {rev.area} • {rev.service}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* HOME FAQ */}
        <section id="home-faq">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Quick Answers
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Common Rancho Cucamonga Mold Removal Questions
                </h2>
              </div>
              <Link href="/faq" className="body-link text-sm shrink-0">
                Read All 10 FAQs →
              </Link>
            </div>
          </Reveal>
          <FaqAccordion items={HOME_FAQS} />
        </section>

        {/* EXTERNAL AUTHORITY VERIFICATION */}
        <AuthorityExternalCard authorityKey="cslb" />

        {/* FINAL PHONE CTA */}
        <PhoneCtaBanner />
      </div>
    </>
  );
}
