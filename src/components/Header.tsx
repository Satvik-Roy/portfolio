"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Command as CommandIcon } from "lucide-react";
import { personal } from "@/data/personal";
import { dispatchFocusSection, type FocusSectionId } from "@/lib/focusEvents";
import { usePortfolio } from "./PortfolioProvider";
import { SocialIcon } from "./SocialIcons";

interface NavItem {
  readonly code: string;
  readonly id: FocusSectionId;
  readonly label: string;
  readonly href: string;
}

const navItems: readonly NavItem[] = [
  { code: "01", id: "systems", label: "SYSTEMS", href: "/#systems" },
  { code: "02", id: "dossier", label: "DOSSIER", href: "/#dossier" },
  { code: "03", id: "contact", label: "CONTACT", href: "/#contact" },
];

export function Header() {
  const { theme, toggleTheme, setCommandOpen } = usePortfolio();
  const isDark = theme === "dark";
  const pathname = usePathname();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [observedSection, setObservedSection] = useState<FocusSectionId | null>(null);

  const activeSection = pathname === "/" ? observedSection : null;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionIds: readonly FocusSectionId[] = ["systems", "dossier", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const evaluateActiveSection = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setObservedSection("contact");
        return;
      }

      if (window.scrollY < 140) {
        setObservedSection(null);
        return;
      }

      const focalY = Math.round(window.innerHeight * 0.32);
      let matched: FocusSectionId | null = null;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalY && rect.bottom > 110) {
          matched = id;
        }
      }

      setObservedSection(matched);
    };

    const observer = new IntersectionObserver(
      () => {
        evaluateActiveSection();
      },
      {
        rootMargin: "-14% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    window.addEventListener("scroll", evaluateActiveSection, { passive: true });
    window.addEventListener("resize", evaluateActiveSection, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", evaluateActiveSection);
      window.removeEventListener("resize", evaluateActiveSection);
    };
  }, [pathname]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    if (item.id === "contact") {
      event.preventDefault();
      const target = document.getElementById("contact");
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
      dispatchFocusSection({ sectionId: "contact" });
      return;
    }

    if (pathname === "/") {
      event.preventDefault();
      const target = document.getElementById(item.id);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
      dispatchFocusSection({ sectionId: item.id });
    }
  };

  return (
    <header className="relative lg:sticky lg:top-0 z-40 w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {/* Left Spec Cell: Identity + Title + Location */}
        <div className="lg:col-span-4 px-5 py-3.5 flex flex-col justify-between gap-1.5 min-w-0">
          <div className="flex items-baseline justify-between gap-3">
            <Link
              href="/"
              className="font-mono text-sm font-semibold tracking-[0.14em] uppercase text-ink hover:text-accent transition-colors"
            >
              {personal.displayName}
            </Link>
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted shrink-0">
              REV {"//"} 2026.1
            </span>
          </div>
          <p className="font-sans text-sm text-muted truncate">
            {personal.title}
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 bg-accent" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink">
              {personal.activeTag}
            </span>
          </div>
        </div>

        {/* Center Spec Cell: Section Indices + Scroll-Spy + Command Palette */}
        <nav
          aria-label="Primary specification navigation"
          className="lg:col-span-4 px-5 py-3 flex flex-wrap items-center justify-between gap-2 min-w-0"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.code}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  data-testid={`header-nav-${item.id}`}
                  data-active={isActive ? "true" : "false"}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-accent font-semibold"
                      : "text-ink hover:text-accent"
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-accent shrink-0"
                    />
                  )}
                  <span>
                    <span className={isActive ? "text-accent mr-1" : "text-muted mr-1"}>
                      {item.code} /
                    </span>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            data-testid="cmdk-trigger"
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 border border-border bg-surface/60 hover:bg-surface hover:border-accent px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink spec-surface-transition cursor-pointer shrink-0"
          >
            <CommandIcon className="w-3 h-3 text-accent" aria-hidden="true" />
            <span>[⌘K]</span>
          </button>
        </nav>

        {/* Right Spec Cell: Theme Switch + Social Icon Buttons */}
        <div className="lg:col-span-4 px-5 py-3 flex flex-col justify-between gap-2 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              THEME:
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label="Toggle theme between Warm Paper and Industrial Charcoal"
              data-testid="theme-toggle"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 cursor-pointer group focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              <span
                className={`font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                  !isDark ? "text-ink font-semibold" : "text-muted"
                }`}
              >
                WARM PAPER
              </span>
              <span
                aria-hidden="true"
                className="relative inline-flex items-center w-9 h-4 border border-border bg-surface p-[2px] spec-surface-transition"
              >
                <span
                  className={`block w-3 h-3 bg-accent transition-transform duration-150 motion-reduce:transition-none ${
                    isDark ? "translate-x-[18px]" : "translate-x-0"
                  }`}
                />
              </span>
              <span
                className={`font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                  isDark ? "text-ink font-semibold" : "text-muted"
                }`}
              >
                INDUSTRIAL CHARCOAL
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border/50 pt-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              PROFILES:
            </span>
            <div className="flex items-center gap-2">
              {personal.links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (${link.handle})`}
                  title={`${link.label} — ${link.handle}`}
                  className="w-8 h-8 inline-flex items-center justify-center border border-border bg-bg hover:bg-surface hover:border-accent text-ink hover:text-accent transition-colors"
                >
                  <SocialIcon id={link.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-left pointer-events-none"
      />
    </header>
  );
}
