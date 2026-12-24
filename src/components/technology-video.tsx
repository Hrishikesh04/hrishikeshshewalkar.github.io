import { Bot, ScanLine, Workflow } from "lucide-react";

export function TechnologyVideo({ videoUrl, posterUrl }: { videoUrl: string; posterUrl: string }) {
  return (
    <section aria-labelledby="technology-video-title" className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <div>
            <p className="eyebrow flex items-center gap-2 text-primary">
              <Bot className="size-4" aria-hidden="true" /> Automation in focus
            </p>
            <h2 id="technology-video-title" className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Precision in motion. Automation at work.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Explore a short visualization of coordinated robotics, repeatable workflows, and automated quality inspection.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[{ icon: Bot, label: "Automation" }, { icon: Workflow, label: "Repeatable workflows" }, { icon: ScanLine, label: "Quality inspection" }].map((item) => (
                <span key={item.label} className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground">
                  <item.icon className="size-3.5" aria-hidden="true" />{item.label}
                </span>
              ))}
            </div>
          </div>
          <figure className="min-w-0 overflow-hidden rounded-2xl border border-border bg-muted shadow-float">
            <video
              aria-label="Automation showcase video"
              src={videoUrl}
              poster={posterUrl}
              controls
              preload="none"
              playsInline
              className="aspect-video w-full object-contain"
            />
            <figcaption className="border-t border-border bg-card px-4 py-3 text-xs leading-5 text-muted-foreground">
              Press play to explore · Silent, AI-generated automation visualization—not footage of my work.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}