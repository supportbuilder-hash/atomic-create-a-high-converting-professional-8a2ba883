"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Star, ArrowRight, Check, Sparkles } from 'lucide-react';
import Reveal from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
};

type CaseStudyItem = {
  title: string;
  before: string;
  after: string;
  result: string;
  image: string;
};

const STAR_BREAKDOWN: { stars: number; percent: number }[] = [
  { stars: 5, percent: 82 },
  { stars: 4, percent: 13 },
  { stars: 3, percent: 3 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 1 },
];

const OVERALL_RATING = 4.9;
const REVIEW_COUNT = 212;

function StarRow({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const starSize = size === "lg" ? "h-6 w-6" : "h-4 w-4";
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            starSize,
            i < Math.round(rating) ? "fill-primary text-primary" : "fill-muted text-muted"
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const t = useTranslations();

  const testimonials = (
    Array.isArray(t.raw("reviewsPage.testimonials.items")) ? t.raw("reviewsPage.testimonials.items") : []
  ) as TestimonialItem[];

  const caseStudies = (
    Array.isArray(t.raw("reviewsPage.caseStudies.items")) ? t.raw("reviewsPage.caseStudies.items") : []
  ) as CaseStudyItem[];

  return (
    <main className="bg-background text-foreground">
      {/* Page header */}
      <Reveal>
        <section className="relative overflow-hidden bg-mesh py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              {t("reviewsPage.pageHeader.eyebrow")}
            </span>
            <h1 className="mt-6 text-balance text-4xl font-display font-semibold tracking-tight md:text-6xl">
              {t("reviewsPage.pageHeader.title")}
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              {t("reviewsPage.pageHeader.subtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Rating summary */}
      <Reveal>
        <section className="mx-auto max-w-5xl px-6 py-20 md:py-24">
          <div className="glass-strong surface-elevated rounded-2xl border border-border p-8 shadow-glow md:p-12">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-[auto_1fr] md:items-center">
              <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
                <span className="text-6xl font-display font-semibold tracking-tight md:text-7xl">
                  {OVERALL_RATING.toFixed(1)}
                </span>
                <StarRow rating={OVERALL_RATING} size="lg" />
                <p className="text-sm text-muted-foreground">
                  {t("reviewsPage.ratingSummary.reviewCountLabel")}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("reviewsPage.ratingSummary.breakdownLabel")}
                </p>
                {STAR_BREAKDOWN.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3">
                    <span className="w-14 shrink-0 text-sm text-muted-foreground">
                      {row.stars} {t("reviewsPage.ratingSummary.starsUnit")}
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-10 shrink-0 text-right text-sm text-muted-foreground">
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Testimonials grid */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-display font-semibold tracking-tight md:text-4xl">
              {t("reviewsPage.testimonials.title")}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t("reviewsPage.testimonials.subtitle")}
            </p>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {testimonials.map((item, i) => (
              <motion.div
                key={item.name}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className={cn(
                  "flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:shadow-glow",
                  i === 0 && "md:col-span-2 md:row-span-1"
                )}
              >
                <StarRow rating={item.rating} />
                <p className="text-pretty leading-relaxed text-foreground/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-auto flex items-center gap-3 pt-2">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-11 w-11 shrink-0 rounded-full border border-border object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </Reveal>

      {/* Case studies */}
      <Reveal>
        <section className="bg-muted/40 py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-muted-foreground">
                {t("reviewsPage.caseStudies.eyebrow")}
              </span>
              <h2 className="mt-5 text-balance text-3xl font-display font-semibold tracking-tight md:text-4xl">
                {t("reviewsPage.caseStudies.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("reviewsPage.caseStudies.subtitle")}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {caseStudies.map((study) => (
                <div
                  key={study.title}
                  className="surface-elevated overflow-hidden rounded-2xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display font-semibold tracking-tight">
                      {study.title}
                    </h3>
                    <div className="mt-4 flex flex-col gap-2 text-sm">
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          {t("reviewsPage.caseStudies.beforeLabel")}
                        </span>
                        <p className="text-muted-foreground">{study.before}</p>
                      </div>
                      <div className="flex items-center justify-center py-1">
                        <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                          {t("reviewsPage.caseStudies.afterLabel")}
                        </span>
                        <p className="text-foreground/90">{study.after}</p>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                      <p className="text-sm font-medium">{study.result}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Final CTA */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="bg-gradient-brand relative overflow-hidden rounded-2xl px-8 py-16 text-center shadow-glow md:px-16">
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-display font-semibold tracking-tight text-primary-foreground md:text-4xl">
              {t("reviewsPage.contactCta.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-primary-foreground/80">
              {t("reviewsPage.contactCta.subtitle")}
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("reviewsPage.contactCta.cta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}