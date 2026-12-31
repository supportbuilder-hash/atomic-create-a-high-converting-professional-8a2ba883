"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { ChevronRight, Sparkles, Home, Activity, Droplet as DropletFallback, Settings, Calendar, Check, ArrowRight, Star } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";

// lucide-react in this project's allowlist has no "Droplet" icon guaranteed; fall back to Activity.
const Droplet = DropletFallback ?? Activity;

type OverviewItem = { icon: string; title: string; description: string };
type DetailItem = { icon: string; title: string; description: string; features: string[] };
type ProcessItem = { title: string; description: string };

const ICON_MAP: Record<string, typeof Sparkles> = {
  design: Sparkles,
  hardscape: Home,
  maintenance: Activity,
  irrigation: Droplet,
  planting: Settings,
  walls: Check,
};

const cardHover: Variants = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: 0.25, ease: "easeOut" } },
};

export default function ServicesPage() {
  const t = useTranslations();

  const overviewItems = (Array.isArray(t.raw("servicesPage.overview.items"))
    ? t.raw("servicesPage.overview.items")
    : []) as OverviewItem[];

  const detailItems = (Array.isArray(t.raw("servicesPage.detail.items"))
    ? t.raw("servicesPage.detail.items")
    : []) as DetailItem[];

  const processItems = (Array.isArray(t.raw("servicesPage.process.items"))
    ? t.raw("servicesPage.process.items")
    : []) as ProcessItem[];

  return (
    <main>
      {/* Page header */}
      <Reveal>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/bdf26e3438824fcca9bf9d377cc5305c.jpg"
              alt={t("servicesPage.header.imageAlt")}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/70 to-background" />
          </div>
          <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
            <nav aria-label={t("servicesPage.header.breadcrumbLabel")} className="mb-6 flex items-center gap-2 text-sm text-primary-foreground/70">
              <Link href="/" className="transition hover:text-primary-foreground">
                {t("servicesPage.header.breadcrumbHome")}
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <span className="text-primary-foreground">{t("servicesPage.header.breadcrumbCurrent")}</span>
            </nav>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground/70">
              {t("servicesPage.header.eyebrow")}
            </p>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">
              {t("servicesPage.header.title")}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
              {t("servicesPage.header.subtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* 3-pillar overview grid */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28" aria-labelledby="overview-heading">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              {t("servicesPage.overview.eyebrow")}
            </p>
            <h2 id="overview-heading" className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t("servicesPage.overview.title")}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t("servicesPage.overview.subtitle")}
            </p>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-6 md:grid-cols-3"
          >
            {overviewItems.map((item, i) => {
              const Icon = ICON_MAP[item.icon] ?? Sparkles;
              return (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                  className="group"
                >
                  <motion.div
                    variants={cardHover}
                    className="surface-elevated h-full rounded-2xl border border-border bg-card p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-card-foreground">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </section>
      </Reveal>

      {/* Detailed services */}
      <Reveal>
        <section className="bg-muted/40 py-20 md:py-28" aria-labelledby="detail-heading">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                {t("servicesPage.detail.eyebrow")}
              </p>
              <h2 id="detail-heading" className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {t("servicesPage.detail.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("servicesPage.detail.subtitle")}
              </p>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {detailItems.map((service, i) => {
                const Icon = ICON_MAP[service.icon] ?? Sparkles;
                const features = Array.isArray(service.features) ? service.features : [];
                return (
                  <Reveal key={i} delay={i * 0.06}>
                    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition hover:-translate-y-1 hover:shadow-glow motion-reduce:transition-none">
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <h3 className="text-xl font-semibold text-card-foreground">{service.title}</h3>
                      </div>
                      <p className="mt-4 leading-relaxed text-muted-foreground">{service.description}</p>
                      <ul className="mt-5 space-y-2.5">
                        {features.map((feature, fi) => (
                          <li key={fi} className="flex items-start gap-2.5 text-sm text-card-foreground">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Process timeline */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-6 py-20 md:py-28" aria-labelledby="process-heading">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              {t("servicesPage.process.eyebrow")}
            </p>
            <h2 id="process-heading" className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t("servicesPage.process.title")}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t("servicesPage.process.subtitle")}
            </p>
          </div>
          <ol className="relative mt-16 space-y-10 border-l border-border pl-8 md:pl-10">
            {processItems.map((step, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <li className="relative">
                  <span
                    className="absolute -left-[2.6rem] flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-glow md:-left-[3.1rem]"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>
      </Reveal>

      {/* Final contact CTA */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-brand px-8 py-16 text-center shadow-glow md:px-16 md:py-20">
            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/15">
                <Star className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
              </div>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
                {t("servicesPage.cta.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-primary-foreground/85">
                {t("servicesPage.cta.subtitle")}
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary-foreground px-7 py-3.5 text-sm font-semibold text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground motion-reduce:transition-none"
                >
                  {t("servicesPage.cta.button")}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}