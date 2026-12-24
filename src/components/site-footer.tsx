import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { resumeUrl } from "@/lib/portfolio-data";

export function SiteFooter() {
  return (
    <footer className="print-hidden border-t border-panel-line bg-panel text-panel-foreground">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 overflow-hidden rounded-full bg-signal">
                <img
                  src={`${import.meta.env.BASE_URL}images/profile-photo.jpeg`}
                  alt="Hrishikesh Sanjayrao Shewalkar profile photo"
                  width={40}
                  height={40}
                  loading="lazy"
                  className="size-full object-cover object-center"
                />
              </span>
              <p className="font-bold">Hrishikesh Sanjayrao Shewalkar</p>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-panel-muted">
              Assistant Manager focused on test automation, quality engineering, and confident enterprise releases.
            </p>
          </div>
          <div>
            <p className="eyebrow text-panel-muted">Explore</p>
            <div className="mt-5 grid gap-3 text-sm">
              <Link to="/about" className="transition-colors hover:text-signal">About</Link>
              <Link to="/skills" className="transition-colors hover:text-signal">Skills</Link>
              <Link to="/experience" className="transition-colors hover:text-signal">Experience</Link>
              <Link to="/international-experience" className="transition-colors hover:text-signal">International experience</Link>
            </div>
          </div>
          <div className="md:justify-self-end">
            <p className="eyebrow text-panel-muted">Professional profile</p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-panel-muted">
              Review my experience or open my resume for your recruitment process.
            </p>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-signal transition-opacity hover:opacity-80"
            >
              View resume <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-panel-line pt-6 text-xs text-panel-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hrishikesh Sanjayrao Shewalkar. All rights reserved.</p>
          <p className="font-mono uppercase tracking-wider">Test Automation · Quality Engineering · PLM</p>
        </div>
      </div>
    </footer>
  );
}
