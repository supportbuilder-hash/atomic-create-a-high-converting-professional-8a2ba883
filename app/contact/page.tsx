"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Mail, Clock, Activity, Square, ChevronDown, Check, AlertCircle } from 'lucide-react';
import { cn } from "@/lib/utils";
import { fadeInUp } from "@/lib/motion";
import Reveal from "@/components/Reveal";

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

export default function ContactPage() {
  const t = useTranslations();

  const [formData, setFormData] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const projectTypes = (
    Array.isArray(t.raw("contact.form.projectTypes")) ? t.raw("contact.form.projectTypes") : []
  ) as string[];
  const budgets = (
    Array.isArray(t.raw("contact.form.budgets")) ? t.raw("contact.form.budgets") : []
  ) as string[];
  const timelines = (
    Array.isArray(t.raw("contact.form.timelines")) ? t.raw("contact.form.timelines") : []
  ) as string[];
  const serviceAreas = (
    Array.isArray(t.raw("contact.info.areas")) ? t.raw("contact.info.areas") : []
  ) as string[];
  const faqItems = (
    Array.isArray(t.raw("contact.faq.items")) ? t.raw("contact.faq.items") : []
  ) as FaqItem[];

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) nextErrors.name = t("contact.form.errorRequired");
    if (!formData.email.trim()) nextErrors.email = t("contact.form.errorRequired");
    else if (!EMAIL_PATTERN.test(formData.email)) nextErrors.email = t("contact.form.errorEmail");
    if (!formData.message.trim()) nextErrors.message = t("contact.form.errorRequired");
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData(INITIAL_FORM);
    }, 900);
  };

  return (
    <main className="bg-background text-foreground">
      {/* Page header */}
      <Reveal>
        <section className="relative overflow-hidden bg-mesh py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <span className="inline-flex items-center rounded-full border border-border bg-background/60 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {t("contact.header.eyebrow")}
            </span>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              {t("contact.header.title")}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {t("contact.header.subtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Form + info + map */}
      <Reveal>
        <section className="relative bg-mesh py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.3fr_1fr]">
            {/* Contact form */}
            <div className="glass-strong rounded-2xl border border-border p-6 shadow-glow md:p-10">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {t("contact.form.title")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                {t("contact.form.subtitle")}
              </p>

              {submitted ? (
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  className="mt-8 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/10 p-5"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-medium text-foreground md:text-base">
                    {t("contact.form.successMessage")}
                  </p>
                </motion.div>
              ) : (
                <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                        {t("contact.form.nameLabel")}
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t("contact.form.namePlaceholder")}
                        autoComplete="name"
                        className="w-full rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                        {t("contact.form.emailLabel")}
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t("contact.form.emailPlaceholder")}
                        autoComplete="email"
                        className="w-full rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
                        {t("contact.form.phoneLabel")}
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t("contact.form.phonePlaceholder")}
                        autoComplete="tel"
                        className="w-full rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>
                    <div>
                      <label htmlFor="projectType" className="mb-1.5 block text-sm font-medium text-foreground">
                        {t("contact.form.projectTypeLabel")}
                      </label>
                      <div className="relative">
                        <select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <option value="">{t("contact.form.projectTypePlaceholder")}</option>
                          {projectTypes.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-foreground">
                        {t("contact.form.budgetLabel")}
                      </label>
                      <div className="relative">
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <option value="">{t("contact.form.budgetPlaceholder")}</option>
                          {budgets.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="mb-1.5 block text-sm font-medium text-foreground">
                        {t("contact.form.timelineLabel")}
                      </label>
                      <div className="relative">
                        <select
                          id="timeline"
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <option value="">{t("contact.form.timelinePlaceholder")}</option>
                          {timelines.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                      {t("contact.form.messageLabel")}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t("contact.form.messagePlaceholder")}
                      className="w-full resize-none rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-all duration-300 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {submitting ? t("contact.form.submittingLabel") : t("contact.form.submitLabel")}
                  </motion.button>
                </form>
              )}
            </div>

            {/* Info + map */}
            <div className="flex flex-col gap-6">
              <div className="glass rounded-2xl border border-border p-6 shadow-glow">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {t("contact.info.title")}
                </h3>
                <ul className="mt-5 space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Activity className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {t("contact.info.phoneLabel")}
                      </p>
                      <p className="text-sm font-medium text-foreground">{t("contact.info.phoneValue")}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {t("contact.info.emailLabel")}
                      </p>
                      <p className="text-sm font-medium text-foreground">{t("contact.info.emailValue")}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {t("contact.info.hoursLabel")}
                      </p>
                      <p className="text-sm font-medium text-foreground">{t("contact.info.hoursValue")}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Square className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {t("contact.info.areaLabel")}
                      </p>
                      <p className="text-sm font-medium text-foreground">{t("contact.info.areaIntro")}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {serviceAreas.map((area) => (
                          <span
                            key={area}
                            className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-xs text-muted-foreground"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-border shadow-glow">
                <img
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/17376fa418be426d8345c16493396643.jpg"
                  alt={t("contact.map.alt")}
                  className="h-56 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 md:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="glass inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground">
                    {t("contact.map.badge")}
                  </span>
                  <h4 className="mt-2 text-base font-semibold text-foreground">{t("contact.map.title")}</h4>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
                    {t("contact.map.subtitle")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {t("contact.faq.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {t("contact.faq.title")}
              </h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                {t("contact.faq.subtitle")}
              </p>
            </div>

            <div className="mt-10 divide-y divide-border rounded-2xl border border-border">
              {faqItems.map((item, i) => (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors duration-300 ease-out hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="text-sm font-medium text-foreground md:text-base">{item.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-out",
                        openFaq === i && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{item.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}