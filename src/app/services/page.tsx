import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES, SERVICES_HUB_CONTENT, SERVICES_HUB_META } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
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
  title: SERVICES_HUB_META.title,
  description: SERVICES_HUB_META.description,
  alternates: { canonical: "/services" },
};

export default function ServicesHubPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SERVICES_HUB_CONTENT.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* HERO */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <HeroMotion className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
                <span>{SERVICES_HUB_CONTENT.badge}</span>
              </div>
              <h1 className="font-display text-3xl font-extrabold sm:text-5xl leading-tight">
                {SERVICES_HUB_CONTENT.h1}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                {SERVICES_HUB_CONTENT.intro}
              </p>
              <div className="pt-2">
                <CallNowButton variant="primary" showNumberBelow />
              </div>
            </HeroMotion>

            <HeroMotion delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-2xl">
                <img
                  src={SERVICES_HUB_CONTENT.heroImage.src}
                  alt={SERVICES_HUB_CONTENT.heroImage.alt}
                  className="h-72 w-full object-cover sm:h-88"
                />
              </div>
            </HeroMotion>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* 9 SILO SUB-SERVICES GRID */}
        <section>
          <Reveal>
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                9 Specialized Service Sub-Pages
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Choose Your Specific Mold Service in Rancho Cucamonga
              </h2>
              <p className="mt-2 text-slate-600">
                Each service page details the exact building-moisture problem, when professional intervention is needed,
                our step-by-step protocol, and what callers should have ready before dialing.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.slug} delay={idx * 0.03}>
                <HoverCard className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-teal-500/60 transition-all">
                    <div className="h-44 overflow-hidden bg-slate-100">
                      <img
                        src={svc.heroImage.src}
                        alt={svc.heroImage.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                        {svc.heroBadge}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                        {svc.name}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                        {svc.metaDescription}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                        {svc.whenProNeeded.slice(0, 2).map((sign, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-700 mt-0.5" aria-hidden="true" />
                            <span className="line-clamp-1">{sign}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <Link
                          href={`/services/${svc.slug}`}
                          className="body-link text-sm inline-flex items-center gap-1"
                        >
                          <span>Explore {svc.name}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6-STEP PROCESS */}
        <ProcessStepsSection
          title="Our 6-Step Rancho Cucamonga Mold Removal Protocol"
          steps={SERVICES_HUB_CONTENT.processSteps}
        />

        {/* PILLAR EDITORIAL CONTENT */}
        <SectionList sections={SERVICES_HUB_CONTENT.sections} />

        {/* CALLER READY CHECKLIST */}
        <CallerReadyBox />

        {/* NEARBY MARKETS BAR */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
            Serving Rancho Cucamonga &amp; 5 Nearby Western Inland Empire Markets
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            All nine mold services are available with rapid local dispatch across Rancho Cucamonga and every nearby
            city hub below:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="body-link text-sm"
              >
                Mold Removal in {loc.city}, {loc.state}
              </Link>
            ))}
          </div>
        </section>

        {/* FAQS */}
        <section>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl mb-6">
            Mold Removal Service FAQs
          </h2>
          <FaqAccordion items={SERVICES_HUB_CONTENT.faqs} />
        </section>

        <AuthorityExternalCard authorityKey="epaGuide" />
        <PhoneCtaBanner />
      </div>
    </>
  );
}
