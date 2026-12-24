import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Code2,
  FileCheck2,
  Globe2,
  Layers3,
  Plane,
  ShieldCheck,
} from "lucide-react";

import studioVideo from "@/assets/quality-studio-loop.mp4.asset.json";
import studioStill from "@/assets/quality-studio-still.webp.asset.json";
import technologyVideo from "@/assets/technology-circuit.mp4.asset.json";
import technologyPoster from "@/assets/technology-circuit.webp.asset.json";
import { EngineeringBackground } from "@/components/engineering-background";
import { TechnologyVideo } from "@/components/technology-video";
import { PageCta } from "@/components/page-cta";
import { QualityJourney } from "@/components/quality-journey";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { experienceHighlights, resumeUrl } from "@/lib/portfolio-data";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    createPortfolioHead(
      "",
      "Portfolio of Hrishikesh Sanjayrao Shewalkar, Assistant Manager specializing in test automation, release validation, smoke testing, and enterprise PLM quality assurance.",
    ),
  component: HomePage,
});

const qualitySteps = [
  { number: "01", title: "Plan", detail: "Test planning & coordination" },
  { number: "02", title: "Automate", detail: "UFT automation initiatives" },
  { number: "03", title: "Validate", detail: "Release validation & smoke testing" },
  { number: "04", title: "Support", detail: "Production release activities" },
] as const;

const focusCards = [
  {
    icon: Code2,
    title: "Test Automation",
    description: "Automation contributions using UFT within enterprise application testing.",
  },
  {
    icon: FileCheck2,
    title: "Release Validation",
    description: "Structured validation and release readiness for critical production releases.",
  },
  {
    icon: Layers3,
    title: "Enterprise PLM Testing",
    description: "Testing experience across CATIA V5 and 3DEXPERIENCE (V6) environments.",
  },
  {
    icon: ClipboardCheck,
    title: "Test Coordination",
    description: "Smoke test planning and close collaboration with stakeholders and application owners.",
  },
] as const;

function QualityFramework() {
  return (
    <div className="relative animate-drift">
      <div className="absolute -inset-5 rounded-[2rem] bg-primary/10 blur-2xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-panel-line bg-panel/70 text-panel-foreground shadow-panel backdrop-blur-md">
        <div className="panel-grid absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="relative p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-signal">Quality framework</p>
              <h2 className="mt-3 text-xl font-bold">From planning to release</h2>
            </div>
            <span className="flex size-11 items-center justify-center rounded-2xl border border-panel-line bg-panel-line/30">
              <ShieldCheck className="size-5 text-signal" aria-hidden="true" />
            </span>
          </div>

          <div className="relative mt-8 space-y-3">
            <div className="absolute left-0 right-0 top-1/2 h-px animate-scan bg-signal/50" aria-hidden="true" />
            {qualitySteps.map((step) => (
              <div
                key={step.number}
                className="relative flex items-center gap-4 rounded-2xl border border-panel-line bg-panel/90 p-4 backdrop-blur-sm"
              >
                <span className="font-mono text-xs text-signal">{step.number}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">{step.title}</p>
                  <p className="mt-1 truncate text-xs text-panel-muted">{step.detail}</p>
                </div>
                <span className="flex size-6 items-center justify-center rounded-full bg-signal/15 text-signal">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2 border-t border-panel-line pt-5">
            {["Enterprise PLM", "CATIA V5", "3DEXPERIENCE"].map((item) => (
              <span key={item} className="rounded-full border border-panel-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-panel-muted">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <main id="main-content">
      <section className="relative isolate overflow-hidden bg-panel text-panel-foreground">
        <EngineeringBackground videoUrl={studioVideo.url} posterUrl={studioStill.url} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 lg:py-28">
          <div className="animate-rise">
            <div className="inline-flex items-center gap-2 rounded-full border border-panel-line bg-panel/70 px-4 py-2 shadow-sm">
              <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
              <span className="eyebrow text-panel-muted">Assistant Manager · Quality Engineering</span>
            </div>
            <h1 className="text-balance mt-7 font-display text-5xl font-extrabold leading-[1.03] tracking-[-0.055em] sm:text-6xl lg:text-[4.6rem]">
              Quality, engineered for <span className="text-signal">every release.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-panel-muted">
              I’m <strong className="font-bold text-panel-foreground">Hrishikesh Sanjayrao Shewalkar</strong>, focused on test automation, release validation, smoke testing, and quality assurance for enterprise PLM applications.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="signal" size="lg">
                <Link to="/experience">Explore my experience <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild variant="soft" size="lg">
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer">View resume</a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-panel-muted">
              {["Test Automation", "Release Readiness", "Stakeholder Collaboration"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <Check className="size-4 text-signal" aria-hidden="true" /> {item}
                </span>
              ))}
            </div>
          </div>
          <QualityFramework />
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {["Product Lifecycle Management", "Enterprise Applications", "Production Releases", "Global Collaboration"].map((item, index) => (
            <div key={item} className="flex min-h-24 items-center gap-3 border-b border-border px-2 py-5 odd:border-r lg:border-b-0 lg:border-r lg:px-6 lg:last:border-r-0">
              <span className="font-mono text-xs text-primary">0{index + 1}</span>
              <p className="text-xs font-bold uppercase leading-5 tracking-wider text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="About me"
              title="A quality mindset with a release-focused approach."
              description="I am an Assistant Manager responsible for test automation, release validation, smoke testing, and quality assurance activities within enterprise Product Lifecycle Management applications."
            />
            <Button asChild variant="link" className="mt-6 h-auto px-0">
              <Link to="/about">More about my approach <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Code2, label: "Automation", text: "Contributing to practical test automation initiatives." },
              { icon: ShieldCheck, label: "Assurance", text: "Validating quality and release readiness." },
              { icon: Globe2, label: "Collaboration", text: "Coordinating with business and global teams." },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1">
                <item.icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="mt-6 font-bold">{item.label}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TechnologyVideo videoUrl={technologyVideo.url} posterUrl={technologyPoster.url} />

      <QualityJourney />

      <section className="border-y border-border bg-muted/45">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Core expertise"
              title="Capabilities across the quality lifecycle."
              description="A balanced mix of automation, application testing, release assurance, and coordination."
            />
            <Button asChild variant="soft" className="self-start sm:self-auto">
              <Link to="/skills">View all skills <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusCards.map((card, index) => (
              <article key={card.title} className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-float">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <card.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-7 text-lg font-bold tracking-tight">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="overflow-hidden rounded-[2rem] bg-panel text-panel-foreground shadow-panel">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="panel-grid border-b border-panel-line p-8 sm:p-12 lg:border-b-0 lg:border-r">
              <p className="eyebrow text-signal">Professional experience</p>
              <h2 className="text-balance mt-5 text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl">
                Leading validation. Supporting confident releases.
              </h2>
              <p className="mt-5 text-sm leading-7 text-panel-muted">
                Experience across critical production releases, multi-application smoke testing, and UFT automation initiatives.
              </p>
              <Button asChild variant="signal" size="lg" className="mt-8">
                <Link to="/experience">Experience highlights <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="p-8 sm:p-12">
              {experienceHighlights.slice(0, 4).map((item, index) => (
                <div key={item.title} className="flex gap-5 border-b border-panel-line py-5 first:pt-0 last:border-b-0 last:pb-0">
                  <span className="font-mono text-xs text-signal">0{index + 1}</span>
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-panel-muted">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:py-20">
          <div>
            <p className="eyebrow flex items-center gap-2 text-soft-foreground/70"><Plane className="size-4" aria-hidden="true" /> International experience</p>
            <h2 className="text-balance mt-5 text-3xl font-bold tracking-[-0.035em] text-soft-foreground sm:text-4xl">
              Production release collaboration in Munich, Germany.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-soft-foreground/75">
              A business trip supporting production release activities and collaborating with global teams, with visits to BMW Headquarters, BMW Office Munich, Marienplatz, and Salzburg, Austria.
            </p>
            <Button asChild variant="soft" size="lg" className="mt-7">
              <Link to="/international-experience">Explore the experience <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="rounded-2xl border border-soft-foreground/15 bg-card p-7 shadow-float">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow text-muted-foreground">Business destination</p>
                <p className="mt-3 text-2xl font-bold">Munich, Germany</p>
              </div>
              <Globe2 className="size-10 text-primary" aria-hidden="true" />
            </div>
            <div className="mt-7 flex items-center gap-3 border-t border-border pt-5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <span>Munich</span><span className="h-px flex-1 bg-border" /><span>Salzburg</span>
            </div>
          </div>
        </div>
      </section>

      <PageCta />
    </main>
  );
}
