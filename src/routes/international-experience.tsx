import { createFileRoute } from "@tanstack/react-router";
import { Building2, Check, Globe2, Landmark, MapPin, Mountain, Plane, UsersRound } from "lucide-react";

import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { internationalPhotos, internationalVisits } from "@/lib/portfolio-data";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/international-experience")({
  head: () =>
    createPortfolioHead(
      "International Experience",
      "Hrishikesh Shewalkar’s Munich business trip supporting production releases and global collaboration, including visits to BMW Headquarters, BMW Office Munich, Marienplatz, and Salzburg.",
    ),
  component: InternationalExperiencePage,
});

const visitIcons = [Building2, Building2, Landmark, Mountain] as const;

function InternationalExperiencePage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="International experience"
        title="Global collaboration from Munich, Germany."
        description="A business trip centered on production release support and collaboration with global teams, complemented by visits to notable destinations in Munich and Salzburg, Austria."
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold shadow-sm">
          <Plane className="size-4 text-primary" aria-hidden="true" /> Munich, Germany
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[2rem] bg-panel text-panel-foreground shadow-panel">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="panel-grid p-8 sm:p-12">
              <p className="eyebrow text-signal">Business trip · Germany</p>
              <h2 className="text-balance mt-5 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">Supporting production releases with global teams.</h2>
              <p className="mt-6 max-w-xl text-sm leading-8 text-panel-muted">
                During my business trip to Munich, Germany, I supported production release activities and collaborated with global teams. The experience brought an international dimension to my work in release validation and quality engineering.
              </p>
            </div>
            <div className="grid border-t border-panel-line sm:grid-cols-2 lg:border-l lg:border-t-0">
              <div className="p-8 sm:border-r sm:border-panel-line sm:p-9">
                <Globe2 className="size-7 text-signal" aria-hidden="true" />
                <h3 className="mt-6 text-lg font-bold">Release support</h3>
                <p className="mt-3 text-sm leading-7 text-panel-muted">Supported production release activities during the Munich business trip.</p>
              </div>
              <div className="border-t border-panel-line p-8 sm:border-t-0 sm:p-9">
                <UsersRound className="size-7 text-signal" aria-hidden="true" />
                <h3 className="mt-6 text-lg font-bold">Global collaboration</h3>
                <p className="mt-3 text-sm leading-7 text-panel-muted">Collaborated with global teams in an international working environment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="trip-gallery-heading" className="border-t border-border bg-muted/45">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <p className="eyebrow text-primary">Trip photographs</p>
          <h2 id="trip-gallery-heading" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Moments from Munich.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">Personal photographs from the BMW building, Marienplatz, and the BMW DCM office.</p>
          <div className="mt-10 grid items-start gap-6 md:grid-cols-3">
            {internationalPhotos.map((photo) => (
              <figure key={photo.title} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="flex aspect-[3/4] items-center justify-center bg-panel">
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="size-full object-contain" />
                </div>
                <figcaption className="p-6">
                  <h3 className="text-xl font-bold tracking-tight">{photo.title}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-primary"><MapPin className="size-3.5" aria-hidden="true" /> {photo.location}</p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/45">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Places visited"
            title="Munich experiences and a visit to Salzburg."
            description="Destinations visited during the international trip, spanning business landmarks and cultural locations."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {internationalVisits.map((visit, index) => {
              const Icon = visitIcons[index] ?? MapPin;
              return (
                <article key={visit.name} className="rounded-[1.5rem] border border-border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold tracking-tight">{visit.name}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-primary"><MapPin className="size-3.5" aria-hidden="true" /> {visit.location}</p>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{visit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-soft p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="eyebrow text-soft-foreground/70">Professional takeaway</p>
            <h2 className="mt-3 text-2xl font-bold text-soft-foreground">Release quality across borders.</h2>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-soft-foreground">
            <Check className="size-4" aria-hidden="true" /> Production support · Global teamwork
          </div>
        </div>
      </section>

      <PageCta />
    </main>
  );
}
