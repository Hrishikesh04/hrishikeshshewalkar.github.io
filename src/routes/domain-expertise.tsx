import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Boxes, Check, Factory, Layers3, Rocket, TestTube2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { domains } from "@/lib/portfolio-data";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/domain-expertise")({
  head: () =>
    createPortfolioHead(
      "Domain Expertise",
      "Domain expertise across Product Lifecycle Management, CATIA V5, 3DEXPERIENCE, enterprise application testing, and production release support.",
    ),
  component: DomainExpertisePage,
});

const domainIcons = [Layers3, Boxes, Factory, TestTube2, Rocket] as const;

function DomainExpertisePage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Domain expertise"
        title="Quality assurance within the PLM ecosystem."
        description="My domain experience connects enterprise application testing with the platforms, validation activities, and production release support that PLM environments require."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {domains.map((domain, index) => {
            const Icon = domainIcons[index] ?? Layers3;
            return (
              <article key={domain.title} className="group flex min-h-72 flex-col rounded-[1.5rem] border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-float">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                </div>
                <h2 className="mt-7 text-xl font-bold leading-7 tracking-tight">{domain.title}</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{domain.description}</p>
              </article>
            );
          })}
          <div className="flex min-h-72 flex-col justify-between rounded-[1.5rem] bg-panel p-7 text-panel-foreground shadow-panel md:col-span-2 lg:col-span-1">
            <div>
              <p className="eyebrow text-signal">Connected expertise</p>
              <h2 className="mt-5 text-2xl font-bold leading-8">Explore the skills behind the domain work.</h2>
            </div>
            <Button asChild variant="signal" className="mt-8 self-start">
              <Link to="/skills">View skills <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/45">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow text-primary">Enterprise context</p>
              <h2 className="text-balance mt-4 text-3xl font-bold tracking-[-0.035em]">Testing activities aligned to production needs.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["Test planning and coordination", "Application smoke testing", "Release validation", "Production release support"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-sm font-semibold">
                  <Check className="size-4 shrink-0 text-primary" aria-hidden="true" /> {item}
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
