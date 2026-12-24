import { createFileRoute } from "@tanstack/react-router";
import { Check, MessageSquareText, Rocket, ShieldCheck } from "lucide-react";

import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    createPortfolioHead(
      "About",
      "Learn about Hrishikesh Sanjayrao Shewalkar’s quality engineering approach across test automation, release validation, smoke testing, and enterprise PLM applications.",
    ),
  component: AboutPage,
});

const contributions = [
  {
    icon: ShieldCheck,
    title: "Quality assurance",
    description: "Applying a structured quality engineering mindset across enterprise PLM application testing.",
  },
  {
    icon: Rocket,
    title: "Release readiness",
    description: "Leading test validation efforts and supporting readiness for critical production releases.",
  },
  {
    icon: MessageSquareText,
    title: "Clear coordination",
    description: "Working closely with business stakeholders, application owners, and global teams.",
  },
] as const;

function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="About me"
        title="Quality engineering with purpose and precision."
        description="I bring together test automation, release validation, and cross-functional coordination to support quality in enterprise Product Lifecycle Management environments."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow text-primary">Professional profile</p>
            <p className="mt-5 font-mono text-sm uppercase tracking-wider text-muted-foreground">Assistant Manager</p>
            <p className="mt-2 text-xl font-bold">Test Automation & Quality Engineering</p>
          </div>
          <div className="space-y-6 text-base leading-8 text-muted-foreground">
            <p>
              I am an Assistant Manager responsible for test automation, release validation, smoke testing, and quality assurance activities within enterprise Product Lifecycle Management (PLM) applications.
            </p>
            <p>
              My work combines hands-on testing expertise with planning, coordination, and stakeholder communication. I have supported critical production releases, coordinated smoke testing across multiple applications, and contributed to automation initiatives using UFT.
            </p>
            <p>
              I work closely with business stakeholders and application owners, leading test validation and release readiness activities with a clear focus on dependable enterprise application quality.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/45">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <SectionHeading
            eyebrow="How I contribute"
            title="Connecting testing detail with release outcomes."
            description="My contribution spans the practical activities needed to move enterprise applications toward production with confidence."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {contributions.map((item) => (
              <article key={item.title} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-7 text-xl font-bold">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="rounded-[2rem] border border-border bg-card p-8 shadow-sm sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow text-primary">Working approach</p>
              <h2 className="text-balance mt-4 text-3xl font-bold tracking-[-0.035em]">Structured testing. Collaborative delivery.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["Plan and coordinate testing", "Contribute to UFT automation", "Validate release readiness", "Communicate with stakeholders"].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-xl bg-muted/60 p-4 text-sm font-semibold leading-6">
                  <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" /> {item}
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
