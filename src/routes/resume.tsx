import { createFileRoute } from "@tanstack/react-router";
import { Award, Check, Download, Globe2, Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CareerHistory } from "@/components/career-history";
import {
  aiLearningTopics,
  certifications,
  experienceHighlights,
  resumeUrl,
  skillGroups,
} from "@/lib/portfolio-data";
import { createPortfolioHead } from "@/lib/seo";

export const Route = createFileRoute("/resume")({
  head: () =>
    createPortfolioHead(
      "Resume",
      "Print-friendly professional resume for Hrishikesh Sanjayrao Shewalkar, Assistant Manager in Test Automation and Quality Engineering with enterprise PLM and production release experience.",
    ),
  component: ResumePage,
});

function ResumePage() {

  // Download the original resume PDF
  const handleResumeDownload = () => {
    const link = document.createElement("a");

    link.href = resumeUrl;
    link.download = "Hrishikesh_Update_Resume.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Print or save the displayed resume as PDF
  const handlePrint = () => {
    window.print();
  };

  return (
    <main id="main-content" className="print-sheet">

      {/* Resume Header */}
      <section className="print-hidden relative overflow-hidden border-b border-border">

        <div
          className="grid-surface absolute inset-0 opacity-45"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">

          <p className="eyebrow text-primary">
            Professional resume
          </p>

          <h1 className="text-balance mt-5 text-4xl font-extrabold tracking-[-0.045em] sm:text-5xl">
            A concise profile for recruiters.
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
            Download my uploaded resume, or review and print the
            professional summary below.
          </p>

          {/* Resume Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">

            <Button
              type="button"
              variant="hero"
              size="lg"
              onClick={handlePrint}
            >
              <Printer aria-hidden="true" />
              Print / save as PDF
            </Button>

            <Button
              type="button"
              variant="soft"
              size="lg"
              onClick={handleResumeDownload}
            >
              <Download aria-hidden="true" />
              Download resume PDF
            </Button>

          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            The download is my original uploaded resume.
            The summary below remains available for printing.
          </p>

        </div>
      </section>

      {/* Resume Content */}
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16 print-sheet">

        <article className="print-card rounded-[1.75rem] border border-border bg-card p-7 shadow-panel sm:p-10 lg:p-12">

          {/* Profile Header */}
          <header className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-start sm:justify-between">

            <div>

              <p className="eyebrow text-primary">
                Professional profile
              </p>

              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.045em]">
                Hrishikesh Sanjayrao Shewalkar
              </h2>

              <p className="mt-3 text-base font-bold">
                Assistant Manager
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Test Automation & Quality Engineering
              </p>

            </div>

            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary font-mono text-xl font-semibold text-primary-foreground">
              HS
            </div>

          </header>

          {/* Profile Summary */}
          <section className="border-b border-border py-8">

            <h3 className="eyebrow text-primary">
              Profile summary
            </h3>

            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Assistant Manager responsible for test automation,
              release validation, smoke testing, and quality assurance
              activities within enterprise Product Lifecycle Management
              (PLM) applications. Experienced in supporting critical
              production releases, coordinating multi-application smoke
              testing, leading test validation and release readiness,
              and contributing to UFT automation initiatives.
            </p>

          </section>

          {/* Core Expertise */}
          <section className="border-b border-border py-8">

            <h3 className="eyebrow text-primary">
              Core expertise
            </h3>

            <div className="mt-5 grid gap-6 sm:grid-cols-3">

              {skillGroups.map((group) => (

                <div key={group.title}>

                  <h4 className="text-sm font-bold leading-6">
                    {group.title}
                  </h4>

                  <ul className="mt-3 space-y-2">

                    {group.skills.map((skill) => (

                      <li
                        key={skill}
                        className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                      >

                        <Check
                          className="mt-0.5 size-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />

                        {skill}

                      </li>

                    ))}

                  </ul>

                </div>

              ))}

            </div>

          </section>

          {/* Professional Experience */}
          <section className="border-b border-border py-8">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

              <div>

                <h3 className="eyebrow text-primary">
                  Professional experience
                </h3>

                <h4 className="mt-4 text-xl font-bold">
                  Assistant Manager
                </h4>

                <p className="mt-1 text-sm text-muted-foreground">
                  Test Automation & Quality Engineering ·
                  Enterprise PLM Applications
                </p>

              </div>

            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">

              {experienceHighlights.map((item) => (

                <li
                  key={item.title}
                  className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                >

                  <Check
                    className="mt-1 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  {item.description}

                </li>

              ))}

            </ul>

          </section>

          {/* Full Career History */}
          <section
            aria-labelledby="resume-career-heading"
            className="border-b border-border py-8"
          >

            <h3
              id="resume-career-heading"
              className="eyebrow text-primary"
            >
              Full career history
            </h3>

            <div className="mt-6">
              <CareerHistory />
            </div>

          </section>

          {/* Domain Expertise */}
          <section className="border-b border-border py-8">

            <h3 className="eyebrow text-primary">
              Domain expertise
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">

              {[
                "Product Lifecycle Management (PLM)",
                "CATIA V5",
                "3DEXPERIENCE",
                "Enterprise Application Testing",
                "Production Release Support",
              ].map((item) => (

                <span
                  key={item}
                  className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground"
                >
                  {item}
                </span>

              ))}

            </div>

          </section>

          {/* Certifications and International Experience */}
          <div className="grid gap-8 pt-8 sm:grid-cols-2">

            <section>

              <h3 className="eyebrow flex items-center gap-2 text-primary">

                <Award
                  className="size-4"
                  aria-hidden="true"
                />

                Certifications

              </h3>

              <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">

                {certifications.map((certification) => (
                  <li key={certification.title}>
                    <span className="font-semibold text-foreground">{certification.title}</span>
                    <span className="block">{certification.date} · {certification.description}</span>
                  </li>
                ))}
                <li>
                  <span className="font-semibold text-foreground">AI-related courses & certifications</span>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {aiLearningTopics.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                </li>

              </ul>

            </section>

            <section>

              <h3 className="eyebrow flex items-center gap-2 text-primary">

                <Globe2
                  className="size-4"
                  aria-hidden="true"
                />

                International experience

              </h3>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Business trip to Munich, Germany, supporting
                production release activities and collaborating
                with global teams.
              </p>

            </section>

          </div>

        </article>

      </div>

    </main>
  );
}
