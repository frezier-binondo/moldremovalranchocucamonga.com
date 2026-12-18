import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { FAQ_INTRO, FAQ_META, TEN_FAQS } from "@/data/faq";
import { LOCATIONS } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { CallNowButton } from "@/components/CallNowButton";
import { HeroMotion, Reveal } from "@/components/MotionPrimitives";
import { RichText } from "@/components/RichText";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  AuthorityExternalCard,
  CallerReadyBox,
  PhoneCtaBanner,
} from "@/components/ContentBlocks";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: FAQ_META.title,
  description: FAQ_META.description,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TEN_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <HeroMotion className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{FAQ_INTRO.badge}</span>
              </span>
              <h1 className="font-display text-3xl font-extrabold sm:text-5xl leading-tight">
                {FAQ_INTRO.h1}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                {FAQ_INTRO.lead}
              </p>
              <div className="pt-2">
                <CallNowButton variant="primary" showNumberBelow />
              </div>
            </HeroMotion>

            <HeroMotion delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-2xl">
                <img
                  src="/images/inspection.jpg"
                  alt="Mold remediation specialist answering homeowner inspection questions in Rancho Cucamonga"
                  className="h-72 w-full object-cover sm:h-84"
                />
              </div>
            </HeroMotion>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 text-base leading-8 text-slate-700">
            {FAQ_INTRO.introParagraphs.map((para, i) => (
              <RichText key={i} text={para} />
            ))}
          </div>
        </Reveal>

        <section aria-labelledby="ten-faqs-heading">
          <Reveal>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Complete Q&amp;A Guide
              </span>
              <h2
                id="ten-faqs-heading"
                className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl"
              >
                10 Most Frequently Asked Mold Removal Questions &amp; Answers
              </h2>
            </div>
          </Reveal>
          <FaqAccordion items={TEN_FAQS} />
        </section>

        <CallerReadyBox />

        {/* INTERNAL LINKS TO SERVICES & LOCATIONS */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-3">
              Explore Related Mold Services
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES.slice(0, 6).map((svc) => (
                <Link key={svc.slug} href={`/services/${svc.slug}`} className="body-link text-sm">
                  {svc.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-3">
              Nearby Inland Empire Locations
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {LOCATIONS.map((loc) => (
                <Link key={loc.slug} href={`/locations/${loc.slug}`} className="body-link text-sm">
                  Mold Removal in {loc.city}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <AuthorityExternalCard authorityKey="epaGuide" />

        <PhoneCtaBanner
          heading="Still Have a Question About Mold in Your Home?"
          description="Skip endless searching—tap Call Now for a straightforward 3-minute conversation with our Rancho Cucamonga remediation specialist."
        />
      </div>
    </>
  );
}
