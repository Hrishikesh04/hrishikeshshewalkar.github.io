import { createFileRoute } from "@tanstack/react-router";
import { Award, BookOpenCheck, BrainCircuit, ChartNoAxesCombined, ChartColumnIncreasing, Check, CalendarDays } from "lucide-react";

import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { aiLearningTopics, certifications } from "@/lib/portfolio-data";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/certifications")({
  head: () =>
    createPortfolioHead(
      "Certifications",
      "Hrishikesh Sanjayrao Shewalkar’s ISTQB, business intelligence, Tableau, and AI-related learning, including prompt engineering, self-healing automation frameworks, and hands-on LLM experience.",
    ),
  component: CertificationsPage,
});

function CertificationsPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Certifications & learning"
        title="Foundational testing knowledge. Continued learning."
        description="Professional certification in software testing, complemented by business intelligence, data visualization, and AI-related courses and certifications."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {certifications.map((certification) => {
            const Icon = certification.category === "Software testing"
              ? Award
              : certification.category === "Business intelligence"
                ? ChartNoAxesCombined
                : ChartColumnIncreasing;
            const iconColors = certification.category === "Software testing"
              ? "bg-primary text-primary-foreground"
              : certification.category === "Business intelligence"
                ? "bg-signal text-signal-foreground"
                : "bg-accent text-accent-foreground";

            return (
              <article key={certification.title} className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card p-7 shadow-sm sm:p-8">
                <div className="absolute right-0 top-0 size-32 rounded-bl-full bg-accent/40" aria-hidden="true" />
                <div className="relative flex flex-1 flex-col">
                  <span className={`flex size-16 items-center justify-center rounded-2xl shadow-float ${iconColors}`}>
                    <Icon className="size-8" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className="eyebrow mt-8 text-primary">{certification.category}</p>
                  <h2 className="mt-4 text-2xl font-bold tracking-[-0.035em]">{certification.title}</h2>
                  <p className="mb-8 mt-5 text-sm leading-7 text-muted-foreground">{certification.description}</p>
                  <div className="mt-auto flex items-center gap-2 rounded-xl border border-border bg-muted/35 p-4 text-sm font-semibold">
                    <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    {certification.date}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <article className="relative mt-6 overflow-hidden rounded-[1.75rem] border border-panel-line bg-panel p-7 text-panel-foreground shadow-panel sm:p-10">
          <div className="panel-grid absolute inset-0 opacity-25" aria-hidden="true" />
          <div className="relative">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-signal text-signal-foreground shadow-float">
              <BrainCircuit className="size-8" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <p className="eyebrow mt-6 text-signal">Continued learning · Artificial intelligence</p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">AI-related courses & certifications</h2>
            <p className="mt-4 text-sm leading-7 text-panel-muted">AI-related learning that complements my quality engineering and automation background.</p>
            <ul className="mt-6 grid gap-4 lg:grid-cols-3">
              {aiLearningTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-3 rounded-xl border border-panel-line bg-card p-5 text-sm font-semibold text-card-foreground">
                  <Check className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden="true" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>

      <section className="border-y border-border bg-muted/45">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <BookOpenCheck className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="text-xl font-bold">Learning alongside practice</h2>
                <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground">Certification and coursework complement hands-on experience in testing, automation, and release validation.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Check className="size-4 text-primary" aria-hidden="true" /> Professional development
            </div>
          </div>
        </div>
      </section>

      <PageCta />
    </main>
  );
}
