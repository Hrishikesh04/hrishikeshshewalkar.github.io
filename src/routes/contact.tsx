import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, FileText, Linkedin, MessageSquareText } from "lucide-react";
import { SiGmail, SiInstagram, SiWhatsapp } from "react-icons/si";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { contactDetails, resumeUrl } from "@/lib/portfolio-data";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    createPortfolioHead(
      "Contact",
      "Contact Hrishikesh Sanjayrao Shewalkar about test automation, quality engineering, release validation, smoke testing, and enterprise PLM opportunities.",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Contact"
        title="Let’s talk quality engineering."
        description="I welcome professional conversations around test automation, quality engineering, release validation, and testing leadership in enterprise PLM environments."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="grid gap-5 sm:grid-cols-2">
              <article className="rounded-[1.5rem] border border-border bg-card p-7 shadow-sm">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <SiGmail className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-7 text-xl font-bold">Email</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">For professional and recruitment inquiries.</p>
                <a href={`mailto:${contactDetails.email}`} className="mt-6 block break-all text-sm font-bold text-primary hover:underline">{contactDetails.email}</a>
              </article>

              <article className="rounded-[1.5rem] border border-border bg-card p-7 shadow-sm">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <Linkedin className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-7 text-xl font-bold">LinkedIn</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Connect and view my professional profile.</p>
                <a href={contactDetails.linkedin} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">View LinkedIn profile <ArrowRight className="size-4" aria-hidden="true" /></a>
              </article>

              <article className="rounded-[1.5rem] border border-border bg-card p-7 shadow-sm">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <SiWhatsapp className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-7 text-xl font-bold">WhatsApp</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Start a professional conversation on WhatsApp.</p>
                <a
                  href={`https://wa.me/${contactDetails.whatsapp.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Hrishikesh Sanjayrao Shewalkar on WhatsApp"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
                >
                  {contactDetails.whatsapp} <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </article>

              <article className="rounded-[1.5rem] border border-border bg-card p-7 shadow-sm">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <SiInstagram className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-7 text-xl font-bold">Instagram</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Follow my Instagram profile.</p>
                <a
                  href={`https://www.instagram.com/${contactDetails.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Hrishikesh Sanjayrao Shewalkar on Instagram"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
                >
                  @{contactDetails.instagram} <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>

          <aside className="rounded-[1.75rem] bg-panel p-8 text-panel-foreground shadow-panel sm:p-9">
            <MessageSquareText className="size-7 text-signal" aria-hidden="true" />
            <h2 className="mt-6 text-2xl font-bold tracking-tight">Conversation topics</h2>
            <p className="mt-3 text-sm leading-7 text-panel-muted">Areas where my professional experience and interests are focused.</p>
            <ul className="mt-7 space-y-4">
              {["Test automation and UFT", "Quality engineering and release validation", "Smoke testing and release readiness", "Enterprise PLM application testing", "Testing coordination and stakeholder collaboration"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6">
                  <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="border-t border-border bg-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="eyebrow text-soft-foreground/70">Prefer a concise overview?</p>
            <h2 className="mt-3 text-2xl font-bold text-soft-foreground">Review my professional resume.</h2>
          </div>
          <Button asChild variant="hero" size="lg">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer"><FileText aria-hidden="true" /> View resume <ArrowRight aria-hidden="true" /></a>
          </Button>
        </div>
      </section>
    </main>
  );
}
