import { ArrowDown } from "lucide-react";

import { professionalExperience } from "@/lib/portfolio-data";

export function CareerTimeline() {
  return (
    <nav
      aria-label="Career timeline"
      className="print-hidden mt-10 rounded-[1.75rem] border border-border bg-muted/45 p-5 sm:p-7"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="eyebrow text-primary">Career at a glance</p>
        <p className="text-xs text-muted-foreground">Select a role to jump to its full details.</p>
      </div>
      <ol className="relative mt-6 grid gap-3 before:absolute before:left-0 before:right-0 before:top-5 before:hidden before:h-px before:bg-border lg:grid-cols-5 lg:before:block">
        {professionalExperience.map((experience, index) => (
          <li key={experience.company} className="relative min-w-0">
            <a
              href={`#career-role-${index}`}
              className="group relative flex h-full gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-float focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:block lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none lg:hover:translate-y-0 lg:hover:shadow-none"
            >
              <span className="relative z-10 mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border-4 border-card bg-primary lg:mb-5 lg:mt-0 lg:size-10 lg:border-[10px]">
                <span className="size-1.5 rounded-full bg-primary-foreground lg:size-2" />
              </span>
              <span className="min-w-0 lg:block lg:rounded-2xl lg:border lg:border-border lg:bg-card lg:p-4 lg:shadow-sm lg:transition-transform lg:group-hover:-translate-y-1">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                  {experience.period}
                </span>
                <span className="mt-2 block text-sm font-bold leading-5">{experience.company}</span>
                <span className="mt-2 line-clamp-2 block text-xs leading-5 text-muted-foreground">
                  {experience.role}
                </span>
                <span className="mt-3 hidden items-center gap-1 text-[10px] font-semibold text-primary lg:flex">
                  View role <ArrowDown className="size-3" aria-hidden="true" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
