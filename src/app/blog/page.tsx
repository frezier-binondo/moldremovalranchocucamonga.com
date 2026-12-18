import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_HUB_INTRO, BLOG_HUB_META, BLOG_POSTS } from "@/data/blog";
import { CallNowButton } from "@/components/CallNowButton";
import { HeroMotion, HoverCard, Reveal } from "@/components/MotionPrimitives";
import {
  AuthorityExternalCard,
  CallerReadyBox,
  PhoneCtaBanner,
  SectionList,
} from "@/components/ContentBlocks";

export const metadata: Metadata = {
  title: BLOG_HUB_META.title,
  description: BLOG_HUB_META.description,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <HeroMotion className="max-w-3xl space-y-5">
            <span className="inline-flex items-center rounded-full bg-teal-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
              {BLOG_HUB_INTRO.badge}
            </span>
            <h1 className="font-display text-3xl font-extrabold sm:text-5xl leading-tight">
              {BLOG_HUB_INTRO.h1}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-300">
              {BLOG_HUB_INTRO.intro}
            </p>
            <div className="pt-2">
              <CallNowButton variant="primary" showNumberBelow />
            </div>
          </HeroMotion>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* BLOG POSTS GRID */}
        <section>
          <Reveal>
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Latest Local Guides
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Featured Rancho Cucamonga Mold Prevention &amp; Remediation Articles
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.05}>
                <HoverCard className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs hover:border-teal-500/60 hover:shadow-md transition-all">
                    <div className="h-56 overflow-hidden bg-slate-100">
                      <img
                        src={post.heroImage.src}
                        alt={post.heroImage.alt}
                        loading={idx < 2 ? "eager" : "lazy"}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
                        <span className="rounded-full bg-teal-50 px-2.5 py-1 font-bold text-teal-800">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{post.publishedDate}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{post.readTime}</span>
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-slate-900 leading-snug">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="hover:text-teal-800 transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                        {post.excerpt}
                      </p>
                      <div className="mt-5 pt-4 border-t border-slate-100">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="body-link text-sm inline-flex items-center gap-1"
                        >
                          <span>Read Full Guide</span>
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

        {/* EDITORIAL RESOURCE GUIDE (ENSURES 1000+ WORDS ON /blog HUB ITSELF) */}
        <SectionList sections={BLOG_HUB_INTRO.editorialSections} />

        {/* CALLER READY BOX */}
        <CallerReadyBox />

        <AuthorityExternalCard authorityKey="epaGuide" />
        <PhoneCtaBanner />
      </div>
    </>
  );
}
