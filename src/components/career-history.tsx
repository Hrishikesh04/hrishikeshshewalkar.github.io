import { Check, MapPin } from "lucide-react";

import { professionalExperience } from "@/lib/portfolio-data";

export function CareerHistory() {
  return (
    <div className="space-y-6">
      {professionalExperience.map((experience, index) => (
        <article
          id={`career-role-${index}`}
          key={experience.company}
          aria-label={experience.company}
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h3 className="text-xl font-bold tracking-tight">{experience.company}</h3>
              <p className="mt-2 text-sm font-semibold text-primary">{experience.role}</p>
              {experience.location && (
                <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                  {experience.location}
                </p>
              )}
            </div>
            <p className="text-sm font-semibold text-muted-foreground">{experience.period}</p>
          </div>
          <ul className="mt-6 space-y-4">
            {experience.responsibilities.map((responsibility) => (
              <li
                key={responsibility}
                className="flex items-start gap-3 text-sm leading-7 text-muted-foreground"
              >
                <Check className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0">{responsibility}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
