import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <svg
        viewBox="0 0 640 420"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="blueprint-circuit pointer-events-none absolute -right-28 top-0 h-full w-[640px] max-w-none opacity-65 sm:-right-12 lg:right-0"
        aria-hidden="true"
      >
        <circle cx="430" cy="205" r="148" />
        <circle cx="430" cy="205" r="120" strokeDasharray="4 12" />
        <circle cx="430" cy="205" r="82" />
        <path d="M430 35v72m0 196v72M260 205h88m164 0h88M325 100l48 48m114 114 48 48M325 310l48-48m114-114 48-48M20 90h145l60 60h70M55 320h130l55-55h70M90 205h165" />
        <rect x="393" y="168" width="74" height="74" rx="12" />
        <rect x="408" y="183" width="44" height="44" rx="6" />
        <circle cx="20" cy="90" r="5" />
        <circle cx="55" cy="320" r="5" />
        <circle cx="90" cy="205" r="5" />
      </svg>
      <div className="absolute -right-20 -top-24 size-80 rounded-full bg-accent/60 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="max-w-3xl animate-rise">
          <p className="eyebrow flex items-center gap-3 text-primary">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="text-balance mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
