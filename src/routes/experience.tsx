import { createFileRoute } from "@tanstack/react-router";
import { BriefcaseBusiness, Check, CircleCheck, UsersRound } from "lucide-react";

import { PageCta } from "@/components/page-cta";
import { CareerHistory } from "@/components/career-history";
import { CareerTimeline } from "@/components/career-timeline";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { experienceHighlights } from "@/lib/portfolio-data";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/experience")({
  head: () =>
    createPortfolioHead(
      "Professional Experience",
      "Hrishikesh Sanjayrao Shewalkar’s career history at BMW TechWorks India, Dassault Systèmes, Nucleon AI, HDFC Bank, and Tata Consultancy Services, with roles, dates, and responsibilities.",
    ),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Professional experience"
        title="Validation leadership for critical releases."
        description="My career spans quality engineering, automation, R&D quality assurance, business analysis, and a banking digitalization internship. Explore all five roles below, from my current position back to my earlier experience."
      >
        <div className="inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm">
          <BriefcaseBusiness className="size-5 text-primary" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold">Assistant Manager</p>
            <p className="mt-1 text-xs text-muted-foreground">Test Automation & Quality Engineering</p>
          </div>
        </div>
      </PageHero>

      <section aria-labelledby="career-history-heading" className="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="eyebrow text-primary">Career history</p>
        <h2 id="career-history-heading" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">My complete professional experience.</h2>
        <p className="mt-4 leading-7 text-muted-foreground">Roles, dates, and responsibilities from my uploaded resume, listed most recent first.</p>
        <CareerTimeline />
        <div className="mt-10">
          <CareerHistory />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Role scope"
              title="Quality across applications and release activities."
              description="Responsibilities span test automation, release validation, smoke testing, and quality assurance within enterprise PLM applications."
            />
            <div className="mt-8 rounded-2xl border border-border bg-muted/45 p-6">
              <UsersRound className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-5 font-bold">Collaborative by design</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Close work with business stakeholders and application owners connects test validation with application and release needs.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute bottom-6 left-[1.15rem] top-6 w-px bg-border" aria-hidden="true" />
            <div className="space-y-5">
              {experienceHighlights.map((item, index) => (
                <article key={item.title} className="relative flex gap-6 rounded-2xl border border-border bg-card p-6 pl-0 shadow-sm sm:p-7 sm:pl-0">
                  <span className="relative z-10 ml-4 flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary shadow-sm sm:ml-5">
                    <CircleCheck className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-primary">Highlight 0{index + 1}</p>
                    <h2 className="mt-2 text-xl font-bold tracking-tight">{item.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-panel text-panel-foreground">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="eyebrow text-signal">Release contribution</p>
              <h2 className="text-balance mt-4 text-3xl font-bold tracking-[-0.035em]">A connected view of quality and readiness.</h2>
              <p className="mt-5 text-sm leading-7 text-panel-muted">
                Test planning, automation, validation, and communication come together to support critical production release activities.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Critical production release support", "Multi-application smoke testing", "Test validation leadership", "UFT automation initiatives"].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-xl border border-panel-line bg-panel-line/10 p-4 text-sm font-semibold leading-6">
                  <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageCta />
    </main>
  );
}
