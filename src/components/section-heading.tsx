import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="eyebrow text-primary">{eyebrow}</p>
      <h2 className="text-balance mt-4 font-display text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 leading-7 text-muted-foreground">{description}</p> : null}
    </div>
  );
}
