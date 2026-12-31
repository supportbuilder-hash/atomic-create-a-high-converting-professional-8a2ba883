"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowRight, Sparkles, Square, Circle, Star, Layout, Activity } from 'lucide-react';
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import { staggerContainer, fadeInUp } from "@/lib/motion";

type ProjectContent = {
  title: string;
  category: string;
  description: string;
};

type Project = ProjectContent & {
  id: string;
  image: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

// Images are inline, non-translatable data — matched by index to the
// translated project copy pulled from the catalog below.
const PROJECT_IMAGES: string[] = [
  "/images/backyard-patio-fire-pit-lounge.jpg",
  "/images/natural-stone-patio-landscaping.jpg",
  "/images/pollinator-garden-native-plants.jpg",
  "/images/outdoor-fire-pit-seating-area.jpg",
  "/images/interlocking-stone-driveway-install.jpg",
  "/images/perennial-garden-border-landscaping.jpg",
  "/images/flagstone-walkway-front-yard.jpg",
];

const CATEGORY_ICONS = [Sparkles, Square, Circle, Star, Layout, Activity];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function PortfolioPage() {
  const t = useTranslations();

  const projectsRaw = Array.isArray(t.raw("portfolio.projects")) ? (t.raw("portfolio.projects") as ProjectContent[]) : [];
  const PROJECTS: Project[] = useMemo(
    () =>
      projectsRaw.map((p, i) => ({
        ...p,
        id: `project-${i}`,
        image: PROJECT_IMAGES[i] ?? PROJECT_IMAGES[0] ?? "",
      })),
    [projectsRaw],
  );

  const testimonialsRaw = Array.isArray(t.raw("portfolio.testimonials")) ? (t.raw("portfolio.testimonials") as Testimonial[]) : [];

  const categories = useMemo(() => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))], [PROJECTS]);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects = useMemo(
    () => (activeCategory === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory)),
    [activeCategory, PROJECTS],
  );

  return (
    <main className="bg-background text-foreground">
      {/* Page header */}
      <Reveal>
        <section className="relative overflow-hidden bg-mesh py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <span className="inline-flex items-center rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm font-medium text-muted-foreground">
              {t("portfolio.header.eyebrow")}
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl">
              {t("portfolio.header.title")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {t("portfolio.header.subtitle")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Filter + grid */}
      <Reveal>
        <section id="work" className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ease-out",
                    activeCategory === cat
                      ? "border-primary bg-primary text-primary-foreground shadow-glow"
                      : "border-border bg-card text-muted-foreground hover:-translate-y-0.5 hover:text-foreground",
                  )}
                >
                  {cat === "All" ? t("portfolio.filterAll") : cat}
                </button>
              ))}
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project) => {
                const iconIndex = categories.indexOf(project.category) % CATEGORY_ICONS.length;
                const CategoryIcon = CATEGORY_ICONS[iconIndex] ?? Sparkles;
                return (
                  <motion.article
                    key={project.id}
                    variants={cardVariants}
                    className="group surface-elevated overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 ease-out hover:-translate-y-1"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground shadow-glow backdrop-blur-md">
                        <CategoryIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {project.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>

            {filteredProjects.length === 0 && (
              <p className="mt-12 text-center text-muted-foreground">{t("portfolio.empty")}</p>
            )}
          </div>
        </section>
      </Reveal>

      {/* Testimonials strip */}
      <Reveal>
        <section className="border-y border-border bg-accent/40 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">{t("portfolio.testimonialsTitle")}</h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("portfolio.testimonialsSubtitle")}</p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonialsRaw.map((item, i) => (
                <Reveal key={`${item.name}-${i}`} delay={i * 0.08}>
                  <div className="glass h-full rounded-2xl border border-border p-6">
                    <span className="text-4xl font-serif leading-none text-primary" aria-hidden="true">
                      &ldquo;
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{item.quote}</p>
                    <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.role}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Closing contact CTA */}
      <Reveal>
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-5xl px-6">
            <div className="flex flex-col items-center gap-6 rounded-2xl bg-gradient-brand p-10 text-center shadow-glow md:p-16">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
                {t("portfolio.cta.title")}
              </h2>
              <p className="max-w-xl text-pretty text-primary-foreground/85">{t("portfolio.cta.subtitle")}</p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-glow transition-all duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("portfolio.cta.button")}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}