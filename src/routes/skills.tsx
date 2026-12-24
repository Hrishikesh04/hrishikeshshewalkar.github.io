import { createFileRoute } from "@tanstack/react-router";
import { Braces, Check, UsersRound } from "lucide-react";

import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/portfolio-data";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/skills")({
  head: () =>
    createPortfolioHead(
      "Skills & Expertise",
      "Explore Hrishikesh Sanjayrao Shewalkar’s expertise in test automation, UFT, CATIA V5 and 3DEXPERIENCE testing, release validation, smoke testing, and coordination.",
    ),
  component: SkillsPage,
});

const groupIcons = [Braces, Check, UsersRound] as const;

function SkillsPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Skills & expertise"
        title="A practical toolkit for enterprise quality."
        description="My expertise spans automation, application testing, release assurance, and the coordination needed to bring these activities together."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="space-y-6">
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[index] ?? Braces;
            return (
              <article key={group.title} className="grid gap-7 rounded-[1.75rem] border border-border bg-card p-7 shadow-sm sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
                <div className="flex items-start gap-5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-primary">0{index + 1}</p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight">{group.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{group.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  {group.skills.map((skill) => (
                    <span key={skill} className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-semibold">
                      <Check className="size-4 text-primary" aria-hidden="true" />
                      {skill}
                      {skill === "GitHub Actions exposure" ? (
                        <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Exposure</span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-panel text-panel-foreground">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow text-signal">Combined capability</p>
              <h2 className="text-balance mt-4 text-3xl font-bold tracking-[-0.035em]">Technical testing grounded in coordination.</h2>
            </div>
            <p className="text-sm leading-8 text-panel-muted">
              From UFT automation and CATIA V5 or 3DEXPERIENCE (V6) testing to smoke test coordination and stakeholder communication, these capabilities support a connected approach to quality engineering and production release readiness.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Domain connection"
          title="Applied within PLM and enterprise application landscapes."
          description="These skills are grounded in Product Lifecycle Management, CATIA V5, 3DEXPERIENCE, enterprise application testing, and production release support."
        />
      </section>

      <PageCta />
    </main>
  );
}
