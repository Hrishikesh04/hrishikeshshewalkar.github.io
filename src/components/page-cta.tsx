import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { resumeUrl } from "@/lib/portfolio-data";

export function PageCta() {
  return (
    <section className="print-hidden border-t border-border bg-soft">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="eyebrow text-soft-foreground/70">Next step</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-soft-foreground">
            Quality engineering for enterprise releases.
          </h2>
          <p className="mt-2 text-sm leading-6 text-soft-foreground/75">
            Explore a concise professional summary or start a conversation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="hero" size="lg">
            <Link to="/contact">Contact me <ArrowRight aria-hidden="true" /></Link>
          </Button>
          <Button asChild variant="soft" size="lg">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer"><FileText aria-hidden="true" /> View resume</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
