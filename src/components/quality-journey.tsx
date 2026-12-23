import { useEffect, useRef, useState } from "react";
import { ArrowDown, Check, ClipboardList, Code2, Rocket, ShieldCheck } from "lucide-react";

const journeySteps = [
  {
    number: "01",
    title: "Plan",
    detail: "Test planning & coordination",
    description:
      "Align test scope, application owners, and release priorities before validation begins.",
    signal: "Scope aligned",
    icon: ClipboardList,
    position: "left-1/2 top-0 -translate-x-1/2",
  },
  {
    number: "02",
    title: "Automate",
    detail: "Automation initiatives",
    description:
      "Build repeatable validation with UFT and modern automation frameworks for enterprise workflows.",
    signal: "Repeatable validation",
    icon: Code2,
    position: "right-0 top-1/2 -translate-y-1/2",
  },
  {
    number: "03",
    title: "Validate",
    detail: "Smoke testing & release validation",
    description:
      "Coordinate smoke testing and validate release readiness across enterprise applications.",
    signal: "Readiness checked",
    icon: ShieldCheck,
    position: "bottom-0 left-1/2 -translate-x-1/2",
  },
  {
    number: "04",
    title: "Support",
    detail: "Production release activities",
    description:
      "Support production releases with coordinated validation and clear stakeholder communication.",
    signal: "Release supported",
    icon: Rocket,
    position: "left-0 top-1/2 -translate-y-1/2",
  },
] as const;

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

export function QualityJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    reducedMotionRef.current = motionQuery.matches;
    setReducedMotion(motionQuery.matches);

    const update = () => {
      frameRef.current = null;
      const track = trackRef.current;
      if (!track || !desktopQuery.matches || motionQuery.matches) return;

      const start = window.scrollY + track.getBoundingClientRect().top;
      const distance = Math.max(track.offsetHeight - window.innerHeight, 1);
      const nextProgress = clamp((window.scrollY - start) / distance);
      setProgress(nextProgress);
      setActiveStep(Math.round(nextProgress * (journeySteps.length - 1)));
    };

    const requestUpdate = () => {
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(update);
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      setReducedMotion(event.matches);
      requestUpdate();
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    desktopQuery.addEventListener("change", requestUpdate);
    motionQuery.addEventListener("change", handleMotionChange);
    update();

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      desktopQuery.removeEventListener("change", requestUpdate);
      motionQuery.removeEventListener("change", handleMotionChange);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const goToStep = (index: number) => {
    setActiveStep(index);
    const track = trackRef.current;
    if (!track || !window.matchMedia("(min-width: 1024px)").matches) return;

    const start = window.scrollY + track.getBoundingClientRect().top;
    const distance = Math.max(track.offsetHeight - window.innerHeight, 1);
    const nextProgress = index / (journeySteps.length - 1);
    setProgress(nextProgress);
    window.scrollTo({
      top: start + distance * nextProgress,
      behavior: reducedMotionRef.current ? "auto" : "smooth",
    });
  };

  const currentStep = journeySteps[activeStep] ?? journeySteps[0];
  const CurrentIcon = currentStep.icon;

  return (
    <section
      aria-labelledby="quality-journey-heading"
      className="relative overflow-clip border-y border-panel-line bg-panel text-panel-foreground"
    >
      <div className="panel-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <div
        className="absolute -left-40 top-1/3 size-96 rounded-full bg-signal/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow text-signal">Quality in motion</p>
            <h2
              id="quality-journey-heading"
              className="text-balance mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl lg:text-5xl"
            >
              Follow a release through four connected stages.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-panel-muted sm:text-base">
              An interactive view of the planning, automation, validation, and production support
              reflected in my professional experience.
            </p>
          </div>
          <p
            className={`shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal ${reducedMotion ? "hidden" : "hidden lg:flex"}`}
          >
            Scroll to explore <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          </p>
        </div>

        <div className={`mt-10 grid gap-4 sm:grid-cols-2 ${reducedMotion ? "" : "lg:hidden"}`}>
          {journeySteps.map((step) => (
            <article
              key={step.title}
              className="rounded-2xl border border-panel-line bg-panel-line/10 p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-signal/15 text-signal">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-signal">{step.number}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
              <p className="mt-1 text-xs font-semibold text-signal">{step.detail}</p>
              <p className="mt-4 text-sm leading-7 text-panel-muted">{step.description}</p>
            </article>
          ))}
        </div>

        <div
          ref={trackRef}
          className={`relative mt-12 h-[300vh] ${reducedMotion ? "hidden" : "hidden lg:block"}`}
        >
          <div className="sticky top-24 flex min-h-[calc(100vh-7rem)] items-center py-6">
            <div className="grid w-full grid-cols-[1.12fr_0.88fr] items-center gap-12 xl:gap-20">
              <div
                data-testid="quality-journey-visual"
                className="relative overflow-hidden rounded-[2rem] border border-panel-line bg-panel-line/10 shadow-panel"
              >
                <div className="panel-grid absolute inset-0 opacity-30" aria-hidden="true" />
                <div className="relative p-7 xl:p-9">
                  <div className="flex items-center justify-between gap-4 border-b border-panel-line pb-5">
                    <div>
                      <p className="eyebrow text-signal">Quality lifecycle</p>
                      <p className="mt-2 text-sm font-semibold">A connected release workflow</p>
                    </div>
                    <span className="rounded-full border border-panel-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-panel-muted">
                      04 stages
                    </span>
                  </div>

                  <div className="relative mx-auto mt-5 h-[22rem] max-w-[30rem]" aria-hidden="true">
                    <div className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/5 blur-2xl" />
                    <div className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2">
                      <div
                        data-testid="quality-orbit"
                        className="size-full rounded-full border border-dashed border-signal/45 transition-transform duration-500"
                        style={{
                          transform: reducedMotion ? "none" : `rotate(${progress * 180}deg)`,
                        }}
                      />
                    </div>
                    <div className="absolute left-1/2 top-1/2 size-44 -translate-x-1/2 -translate-y-1/2">
                      <div
                        className="size-full rounded-full border border-panel-line transition-transform duration-500"
                        style={{
                          transform: reducedMotion ? "none" : `rotate(${progress * -240}deg)`,
                        }}
                      >
                        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
                        <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-signal/40" />
                      </div>
                    </div>
                    <div className="absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.75rem] border border-signal/40 bg-signal text-signal-foreground shadow-panel">
                      <CurrentIcon key={currentStep.title} className="size-9" />
                    </div>

                    {journeySteps.map((step, index) => {
                      const isActive = activeStep === index;
                      return (
                        <div
                          key={step.title}
                          className={`absolute ${step.position} flex flex-col items-center gap-2`}
                        >
                          <span
                            className={`flex size-12 items-center justify-center rounded-2xl border transition-all duration-500 ${isActive ? "scale-110 border-signal bg-signal text-signal-foreground shadow-panel" : "border-panel-line bg-panel text-panel-muted"}`}
                          >
                            <step.icon className="size-5" />
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider transition-colors ${isActive ? "text-signal" : "text-panel-muted"}`}
                          >
                            {step.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div
                    key={currentStep.title}
                    className="mt-4 rounded-2xl border border-panel-line bg-panel/80 p-5"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-xs text-signal">Stage {currentStep.number}</p>
                      <p className="flex items-center gap-2 text-xs font-semibold text-panel-muted">
                        <Check className="size-4 text-signal" aria-hidden="true" />{" "}
                        {currentStep.signal}
                      </p>
                    </div>
                    <p className="mt-3 text-lg font-bold">{currentStep.detail}</p>
                  </div>

                  <div
                    className="mt-6 h-1 overflow-hidden rounded-full bg-panel-line"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full origin-left rounded-full bg-signal"
                      style={{ transform: `scaleX(${progress})` }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {journeySteps.map((step, index) => {
                  const isActive = activeStep === index;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => goToStep(index)}
                      className={`group relative w-full rounded-2xl border p-5 text-left transition-all duration-500 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-signal xl:p-6 ${isActive ? "translate-x-2 border-signal/60 bg-signal/10" : "border-panel-line bg-panel-line/5 opacity-55 hover:opacity-90"}`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`pt-1 font-mono text-xs ${isActive ? "text-signal" : "text-panel-muted"}`}
                        >
                          {step.number}
                        </span>
                        <div>
                          <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
                          <p
                            className={`mt-1 text-xs font-semibold ${isActive ? "text-signal" : "text-panel-muted"}`}
                          >
                            {step.detail}
                          </p>
                          <p
                            className={`mt-3 text-sm leading-6 text-panel-muted transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
