"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Square, Activity, Sparkles, Check, Mail, Bell, Info, ArrowRight, Star, Image as ImageIcon } from 'lucide-react';
import Reveal from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";

type ServiceItem = { title: string; description: string; cta: string };
type WhyUsPoint = { title: string; description: string };
type PortfolioItem = { alt: string; category: string };
type ReviewItem = { quote: string; name: string; role: string };
type ContactDetail = { label: string; value: string };
type BadgeItem = { label: string };

const SERVICE_ICONS = [Square, Activity, Sparkles];
const PORTFOLIO_IMAGES = [
  "/images/stone-patio-backyard-landscaping.jpg",
  "/images/front-yard-garden-bed-design.jpg",
  "/images/retaining-wall-natural-stone-landscaping.jpg",
  "/images/outdoor-fire-pit-patio-seating.jpg",
  "/images/manicured-lawn-suburban-home-canada.jpg",
  "/images/wooden-deck-garden-landscaping-project.jpg",
];
const CONTACT_ICONS = [Bell, Mail, Info];

type FormState = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
};

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

function FieldShell({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-1.5">{children}</div>;
}

export default function HomePage() {
  const t = useTranslations();

  const services = (Array.isArray(t.raw("home.services.items")) ? t.raw("home.services.items") : []) as ServiceItem[];
  const whyUsPoints = (Array.isArray(t.raw("home.whyUs.points")) ? t.raw("home.whyUs.points") : []) as WhyUsPoint[];
  const portfolioItems = (Array.isArray(t.raw("home.portfolio.items")) ? t.raw("home.portfolio.items") : []) as PortfolioItem[];
  const reviews = (Array.isArray(t.raw("home.reviews.items")) ? t.raw("home.reviews.items") : []) as ReviewItem[];
  const contactDetails = (Array.isArray(t.raw("home.contact.details")) ? t.raw("home.contact.details") : []) as ContactDetail[];
  const trustBadges = (Array.isArray(t.raw("home.hero.badges")) ? t.raw("home.hero.badges") : []) as BadgeItem[];
  const projectTypes = (Array.isArray(t.raw("home.hero.form.projectTypes")) ? t.raw("home.hero.form.projectTypes") : []) as string[];
  const budgets = (Array.isArray(t.raw("home.hero.form.budgets")) ? t.raw("home.hero.form.budgets") : []) as string[];
  const timelines = (Array.isArray(t.raw("home.hero.form.timelines")) ? t.raw("home.hero.form.timelines") : []) as string[];

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(t("home.hero.form.errorMessage"));
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <main className="overflow-x-clip">
      {/* HERO */}
      <section id="home" className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/f12797490fed483c8b1ee777d734be1b.jpg"
            alt="Beautifully landscaped Canadian backyard with stone patio and lush garden"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-28 md:grid-cols-2 md:items-center md:pb-28 md:pt-36 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6">
              <span className="w-fit rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                {t("home.hero.eyebrow")}
              </span>
              <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {t("home.hero.title")}
              </h1>
              <p className="text-pretty max-w-xl text-lg leading-relaxed text-muted-foreground">
                {t("home.hero.subtitle")}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none"
                >
                  {t("home.hero.primaryCta")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-muted motion-reduce:transition-none"
                >
                  {t("home.hero.secondaryCta")}
                </Link>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {trustBadges.map((badge, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                  >
                    <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {badge.label}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="hero-form" className="glass-strong rounded-2xl p-6 sm:p-8">
              <div className="mb-5">
                <h2 className="text-xl font-semibold text-foreground">{t("home.hero.form.title")}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{t("home.hero.form.subtitle")}</p>
              </div>

              {submitted ? (
                <div className="flex flex-col items-center gap-3 rounded-xl bg-primary/10 px-6 py-10 text-center">
                  <Check className="h-8 w-8 text-primary" aria-hidden="true" />
                  <p className="text-base font-semibold text-foreground">{t("home.hero.form.successTitle")}</p>
                  <p className="text-sm text-muted-foreground">{t("home.hero.form.successMessage")}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FieldShell>
                      <label htmlFor="name" className="text-xs font-medium text-muted-foreground">
                        {t("home.hero.form.nameLabel")}
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder={t("home.hero.form.namePlaceholder")}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-md outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </FieldShell>
                    <FieldShell>
                      <label htmlFor="email" className="text-xs font-medium text-muted-foreground">
                        {t("home.hero.form.emailLabel")}
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder={t("home.hero.form.emailPlaceholder")}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-md outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </FieldShell>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FieldShell>
                      <label htmlFor="phone" className="text-xs font-medium text-muted-foreground">
                        {t("home.hero.form.phoneLabel")}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder={t("home.hero.form.phonePlaceholder")}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-md outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </FieldShell>
                    <FieldShell>
                      <label htmlFor="projectType" className="text-xs font-medium text-muted-foreground">
                        {t("home.hero.form.projectTypeLabel")}
                      </label>
                      <select
                        id="projectType"
                        value={form.projectType}
                        onChange={(e) => handleChange("projectType", e.target.value)}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground backdrop-blur-md outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <option value="">{t("home.hero.form.projectTypePlaceholder")}</option>
                        {projectTypes.map((type, i) => (
                          <option key={i} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </FieldShell>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FieldShell>
                      <label htmlFor="budget" className="text-xs font-medium text-muted-foreground">
                        {t("home.hero.form.budgetLabel")}
                      </label>
                      <select
                        id="budget"
                        value={form.budget}
                        onChange={(e) => handleChange("budget", e.target.value)}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground backdrop-blur-md outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <option value="">{t("home.hero.form.budgetPlaceholder")}</option>
                        {budgets.map((budget, i) => (
                          <option key={i} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </FieldShell>
                    <FieldShell>
                      <label htmlFor="timeline" className="text-xs font-medium text-muted-foreground">
                        {t("home.hero.form.timelineLabel")}
                      </label>
                      <select
                        id="timeline"
                        value={form.timeline}
                        onChange={(e) => handleChange("timeline", e.target.value)}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground backdrop-blur-md outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <option value="">{t("home.hero.form.timelinePlaceholder")}</option>
                        {timelines.map((timeline, i) => (
                          <option key={i} value={timeline}>
                            {timeline}
                          </option>
                        ))}
                      </select>
                    </FieldShell>
                  </div>

                  <FieldShell>
                    <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
                      {t("home.hero.form.messageLabel")}
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder={t("home.hero.form.messagePlaceholder")}
                      className="resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-md outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </FieldShell>

                  {error ? <p className="text-sm text-destructive">{error}</p> : null}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none"
                  >
                    {t("home.hero.form.submitCta")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">
              {t("home.services.eyebrow")}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {t("home.services.title")}
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">{t("home.services.subtitle")}</p>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, i) => {
            const Icon = SERVICE_ICONS[i] ?? Square;
            return (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <Link
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  {service.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* WHY US */}
      <section id="why-us" className="bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.whyUs.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {t("home.whyUs.title")}
              </h2>
              <p className="mt-4 text-pretty text-lg text-muted-foreground">{t("home.whyUs.subtitle")}</p>
            </div>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {whyUsPoints.map((point, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Star className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{point.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{point.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">
              {t("home.portfolio.eyebrow")}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {t("home.portfolio.title")}
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">{t("home.portfolio.subtitle")}</p>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {portfolioItems.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card"
            >
              <Image
                src={PORTFOLIO_IMAGES[i % PORTFOLIO_IMAGES.length] as string}
                alt={item.alt}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-muted motion-reduce:transition-none"
          >
            {t("home.portfolio.cta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.reviews.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {t("home.reviews.title")}
              </h2>
              <p className="mt-4 text-pretty text-lg text-muted-foreground">{t("home.reviews.subtitle")}</p>
            </div>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">&ldquo;{review.quote}&rdquo;</p>
                <div>
                  <p className="text-sm font-semibold text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">
              {t("home.contact.eyebrow")}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {t("home.contact.title")}
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">{t("home.contact.subtitle")}</p>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {contactDetails.map((detail, i) => {
            const Icon = CONTACT_ICONS[i] ?? Info;
            return (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-foreground">{detail.label}</p>
                <p className="text-sm text-muted-foreground">{detail.value}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Link
            href="#hero-form"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none"
          >
            {t("home.contact.cta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
