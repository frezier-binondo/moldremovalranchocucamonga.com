import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, ShieldCheck } from "lucide-react";
import { LOCATIONS, LOCATIONS_HUB_CONTENT, LOCATIONS_HUB_META } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { CallNowButton } from "@/components/CallNowButton";
import { HeroMotion, HoverCard, Reveal } from "@/components/MotionPrimitives";
import {
  AuthorityExternalCard,
  CallerReadyBox,
  PhoneCtaBanner,
  SectionList,
} from "@/components/ContentBlocks";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: LOCATIONS_HUB_META.title,
  description: LOCATIONS_HUB_META.description,
  alternates: { canonical: "/locations" },
};

export default function LocationsHubPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LOCATIONS_HUB_CONTENT.faqs.map((f) => ({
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
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{LOCATIONS_HUB_CONTENT.badge}</span>
              </span>
              <h1 className="font-display text-3xl font-extrabold sm:text-5xl leading-tight">
                {LOCATIONS_HUB_CONTENT.h1}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                {LOCATIONS_HUB_CONTENT.intro}
              </p>
              <div className="pt-2">
                <CallNowButton variant="primary" showNumberBelow />
              </div>
            </HeroMotion>

            <HeroMotion delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-2xl">
                <img
                  src={LOCATIONS_HUB_CONTENT.heroImage.src}
                  alt={LOCATIONS_HUB_CONTENT.heroImage.alt}
                  className="h-72 w-full object-cover sm:h-88"
                />
              </div>
            </HeroMotion>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* 5 DEDICATED NEARBY MARKET CARDS */}
        <section>
          <Reveal>
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                5 Dedicated Nearby Market Hubs
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Select Your Western Inland Empire City for Local Mold Removal Details
              </h2>
              <p className="mt-2 text-slate-600">
                Alongside our headquarters in Rancho Cucamonga ({SITE.serviceZipCodes.join(", ")}), we maintain
                dedicated daily response routes across these five adjacent markets:
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LOCATIONS.map((loc, idx) => (
              <Reveal key={loc.slug} delay={idx * 0.04}>
                <HoverCard className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs hover:border-teal-500/60 transition-all">
                    <div className="h-48 overflow-hidden bg-slate-100">
                      <img
                        src={loc.heroImage.src}
                        alt={loc.heroImage.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-extrabold text-slate-900">
                          {loc.city}, {loc.state}
                        </h3>
                        <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">
                          ZIP {loc.zipCodes.join(", ")}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{loc.responseTime}</span>
                      </div>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                        {loc.housingAngle}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {loc.neighborhoods.slice(0, 3).map((nb) => (
                          <span
                            key={nb}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                          >
                            {nb}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 pt-4 border-t border-slate-100">
                        <Link
                          href={`/locations/${loc.slug}`}
                          className="body-link text-sm inline-flex items-center gap-1"
                        >
                          <span>Mold Removal in {loc.city}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </HoverCard>
              </Reveal>
            ))}

            {/* Rancho Cucamonga Base Card */}
            <Reveal delay={0.2}>
              <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-teal-600/40 bg-gradient-to-br from-slate-950 to-teal-950 p-6 text-white shadow-lg">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Primary Headquarters</span>
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    Rancho Cucamonga, CA
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Serving Alta Loma, Etiwanda, Victoria Gardens, Terra Vista, Day Creek, Red Hill, and Haven Avenue
                    business parks across {SITE.serviceZipCodes.join(", ")}—plus extended availability for Rialto,
                    Montclair, and Claremont.
                  </p>
                </div>
                <div className="mt-6 space-y-3">
                  <CallNowButton variant="full" />
                  <Link href="/" className="body-link-dark text-xs inline-block">
                    Return to Rancho Cucamonga Home →
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FULL SERVICES AVAILABLE IN EVERY CITY */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            All 9 Specialized Mold Services Dispatched to Every City
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Start from our pillar{" "}
            <Link href="/services" className="body-link">
              mold removal in Rancho Cucamonga
            </Link>{" "}
            guide or pick any specialized discipline available across all five nearby markets:
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-teal-800 hover:bg-amber-50 transition-colors"
              >
                <span className="underline decoration-amber-500 underline-offset-4">{svc.name}</span>
                <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        {/* EDITORIAL SECTIONS */}
        <SectionList sections={LOCATIONS_HUB_CONTENT.sections} />

        {/* CALLER READY BOX */}
        <CallerReadyBox />

        {/* FAQS */}
        <section>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl mb-6">
            Inland Empire Service Area FAQs
          </h2>
          <FaqAccordion items={LOCATIONS_HUB_CONTENT.faqs} />
        </section>

        <AuthorityExternalCard authorityKey="epaGuide" />
        <PhoneCtaBanner />
      </div>
    </>
  );
}
