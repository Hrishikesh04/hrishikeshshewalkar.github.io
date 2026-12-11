import { createFileRoute } from "@tanstack/react-router";
import { Award, BookOpenCheck, BrainCircuit, Check } from "lucide-react";

import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/certifications")({
  head: () =>
    createPortfolioHead(
      "Certifications",
      "Certifications and continued learning for Hrishikesh Shewalkar, including ISTQB Certified Tester and AI-related courses and certifications.",
    ),
  component: CertificationsPage,
});

function CertificationsPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Certifications & learning"
        title="Foundational testing knowledge. Continued learning."
        description="Professional certification in software testing alongside AI-related courses and certifications that support an ongoing learning mindset."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-8 shadow-sm sm:p-10">
            <div className="absolute right-0 top-0 size-40 rounded-bl-full bg-accent/50" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-start justify-between gap-5">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-float">
                  <Award className="size-6" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-soft px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-soft-foreground">Certified</span>
              </div>
              <p className="eyebrow mt-8 text-primary">Testing certification</p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em]">ISTQB Certified Tester</h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                Professional certification supporting a strong foundation in software testing principles and quality engineering practice.
              </p>
              <div className="mt-8 rounded-xl border border-dashed border-border bg-muted/35 p-4">
                <p className="text-xs leading-6 text-muted-foreground">
                  <span className="font-bold text-foreground">Details placeholder:</span> Certification level, issuing body, and year can be added here.
                </p>
              </div>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-[1.75rem] border border-panel-line bg-panel p-8 text-panel-foreground shadow-panel sm:p-10">
            <div className="panel-grid absolute inset-0 opacity-25" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-start justify-between gap-5">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-signal text-signal-foreground shadow-float">
                  <BrainCircuit className="size-6" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-panel-line px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-panel-muted">Continued learning</span>
              </div>
              <p className="eyebrow mt-8 text-signal">Emerging technology</p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em]">AI-related courses & certifications</h2>
              <p className="mt-5 text-sm leading-7 text-panel-muted">
                Additional learning through AI-related courses and certifications, complementing my professional quality engineering background.
              </p>
              <div className="mt-8 rounded-xl border border-dashed border-panel-line bg-panel-line/10 p-4">
                <p className="text-xs leading-6 text-panel-muted">
                  <span className="font-bold text-panel-foreground">Details placeholder:</span> Course names, providers, and completion details can be added here.
                </p>
              </div>
            </div>
          </article>
        </div>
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
