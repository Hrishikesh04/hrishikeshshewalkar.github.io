import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { navigation, resumeUrl } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

function ThemeToggle() {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");

    try {
      localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
      );
    } catch {
      // The visual theme still works when storage is unavailable.
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="rounded-full"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
    >
      <Sun className="dark:hidden" aria-hidden="true" />
      <Moon className="hidden dark:block" aria-hidden="true" />
    </Button>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  // GitHub Pages compatible profile photo path
  const profilePhotoUrl =
    `${import.meta.env.BASE_URL}images/profile-photo.jpeg`;

  return (
    <header className="print-hidden sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">

      {/* Skip to content */}
      <a
        href="#main-content"
        className="absolute left-4 top-3 z-50 -translate-y-24 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      {/* Main Header */}
      <div className="mx-auto grid h-20 max-w-[92rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 min-[375px]:px-5 sm:flex sm:justify-between sm:gap-5 sm:px-8">

        {/* Logo and Name */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">

          {/* Profile Photo */}
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label="Open profile picture"
                title="View profile picture"
                className="flex size-10 shrink-0 cursor-pointer overflow-hidden rounded-full bg-primary shadow-float transition-transform hover:-rotate-3 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >

            <img
              src={profilePhotoUrl}
              alt="Hrishikesh Sanjayrao Shewalkar profile photo"
              width={40}
              height={40}
              className="size-full object-cover object-center"
              loading="eager"
            />

              </button>
            </DialogTrigger>
            <DialogContent className="max-h-[94dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border-border bg-card p-4 text-card-foreground sm:p-6">
              <DialogHeader className="pr-8 text-left">
                <DialogTitle>Hrishikesh Sanjayrao Shewalkar</DialogTitle>
                <DialogDescription>Profile picture</DialogDescription>
              </DialogHeader>
              <div className="flex aspect-[3/4] max-h-[72dvh] items-center justify-center overflow-hidden rounded-xl bg-muted">
                <img
                  src={profilePhotoUrl}
                  alt="Full profile picture of Hrishikesh Sanjayrao Shewalkar"
                  className="size-full object-contain"
                />
              </div>
            </DialogContent>
          </Dialog>

          {/* Name and Designation */}
          <Link to="/" aria-label="Hrishikesh Sanjayrao Shewalkar, home" className="block min-w-0">

            <span className="block text-[11px] font-bold leading-tight tracking-tight min-[375px]:text-xs sm:text-sm">
              Hrishikesh Sanjayrao Shewalkar
            </span>

            <span className="mt-0.5 block whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.08em] text-muted-foreground min-[375px]:text-[9px] sm:text-[10px] sm:tracking-[0.13em]">
              Quality Engineering
            </span>

          </Link>

        </div>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-0.5 xl:flex"
          aria-label="Primary navigation"
        >

          {navigation.map((item) =>
            item.href === "/resume" ? (

              <a
                key={item.href}
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-2.5 py-2 text-[11px] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </a>

            ) : (

              <Link
                key={item.href}
                to={item.href}
                activeOptions={{
                  exact: item.href === "/",
                }}
                className="rounded-full px-2.5 py-2 text-[11px] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeProps={{
                  className:
                    "bg-accent text-accent-foreground",
                }}
              >
                {item.label}
              </Link>

            )
          )}

        </nav>

        {/* Theme Toggle and Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">

          <ThemeToggle />

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="rounded-full xl:hidden"
            onClick={() =>
              setMenuOpen((open) => !open)
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
          >

            {menuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}

          </Button>

        </div>

      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={cn(
          "absolute left-0 right-0 top-full border-b border-border bg-background px-5 pb-6 pt-3 shadow-panel xl:hidden",
          menuOpen ? "block" : "hidden"
        )}
      >

        <nav
          className="mx-auto grid max-w-2xl grid-cols-2 gap-2"
          aria-label="Mobile navigation"
        >

          {navigation.map((item) =>
            item.href === "/resume" ? (

              <a
                key={item.href}
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  setMenuOpen(false)
                }
                className="rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </a>

            ) : (

              <Link
                key={item.href}
                to={item.href}
                activeOptions={{
                  exact: item.href === "/",
                }}
                onClick={() =>
                  setMenuOpen(false)
                }
                className="rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeProps={{
                  className:
                    "bg-accent text-accent-foreground",
                }}
              >
                {item.label}
              </Link>

            )
          )}

        </nav>

      </div>

    </header>
  );
}
