"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { personal } from "@/data/personal";
import { competitiveProfiles } from "@/data/profiles";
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
  const { theme, toggleTheme, setCommandOpen, preloadCommandPalette } = usePortfolio();
  const isLight = theme === "light";
  const pathname = usePathname();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [observedSection, setObservedSection] = useState<FocusSectionId | null>(null);
  const codolio = competitiveProfiles.find((p) => p.id === "codolio");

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
    const cachedSections = sectionIds
      .map((id) => {
        const el = document.getElementById(id);
        return el ? { id, el } : null;
      })
      .filter((entry): entry is { id: FocusSectionId; el: HTMLElement } => entry !== null);

    if (cachedSections.length === 0) {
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

      for (const { id, el } of cachedSections) {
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

    for (const { el } of cachedSections) {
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
      <div className="px-4 sm:px-5 py-2.5 lg:py-0 lg:h-[60px] flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-4 gap-y-2.5">
        {/* Left: Brand + Static Location Marker */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-2.5 gap-y-1 min-w-0 shrink-0">
          <Link
            href="/"
            className="min-h-[28px] inline-flex items-center font-mono text-sm font-semibold tracking-[0.14em] uppercase text-ink hover:text-accent-text transition-colors whitespace-nowrap"
          >
            {personal.displayName}
          </Link>
          <span
            className="hidden sm:inline-block lg:hidden xl:inline-block h-3.5 w-[1px] bg-border shrink-0"
            aria-hidden="true"
          />
          <div className="flex lg:hidden xl:flex items-center gap-1.5 min-w-0">
            <span
              className="inline-block w-[6px] h-[6px] bg-muted shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted whitespace-nowrap">
              {personal.activeTag}
            </span>
          </div>
        </div>

        {/* Center: Section Indices + Scroll-Spy + Command Palette */}
        <nav
          aria-label="Primary specification navigation"
          className="flex flex-wrap lg:flex-nowrap items-center gap-x-3.5 xl:gap-x-4 gap-y-2 min-w-0"
        >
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
                className={`min-h-[28px] inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-accent-text font-semibold"
                    : "text-ink hover:text-accent-text"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-accent shrink-0"
                  />
                )}
                <span>
                  <span className={isActive ? "text-accent-text mr-1" : "text-muted mr-1"}>
                    {item.code} /
                  </span>
                  {item.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            onMouseEnter={preloadCommandPalette}
            onFocus={preloadCommandPalette}
            data-testid="cmdk-trigger"
            aria-label="Open command palette"
            className="min-h-[28px] inline-flex items-center justify-center border border-border bg-surface hover:border-accent px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink spec-surface-transition cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>[⌘K]</span>
          </button>
        </nav>

        {/* Right: Single-Row Theme Switch + Synced Social Icons */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-2 min-w-0 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={isLight}
            aria-label="Warm Paper light theme"
            data-testid="theme-toggle"
            onClick={toggleTheme}
            className="min-h-[28px] inline-flex items-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-accent whitespace-nowrap"
          >
            <span
              className={`font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                !isLight ? "text-ink font-semibold" : "text-muted"
              }`}
            >
              <span className="hidden xl:inline">INDUSTRIAL </span>CHARCOAL
            </span>
            <span
              aria-hidden="true"
              className="relative inline-flex items-center w-9 h-4 border border-border bg-surface p-[2px] spec-surface-transition shrink-0"
            >
              <span
                className={`block w-3 h-3 bg-accent transition-transform duration-150 motion-reduce:transition-none ${
                  isLight ? "translate-x-[18px]" : "translate-x-0"
                }`}
              />
            </span>
            <span
              className={`font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                isLight ? "text-ink font-semibold" : "text-muted"
              }`}
            >
              <span className="hidden xl:inline">WARM </span>PAPER
            </span>
          </button>

          <span
            className="hidden sm:inline-block h-4 w-[1px] bg-border shrink-0"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1.5">
            {personal.links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (${link.handle})`}
                title={`${link.label} — ${link.handle}`}
                className="w-8 h-8 inline-flex items-center justify-center border border-border bg-bg hover:bg-surface hover:border-accent text-ink hover:text-accent-text transition-colors"
              >
                <SocialIcon id={link.id} className="w-4 h-4" />
              </a>
            ))}
            {codolio && (
              <a
                href={codolio.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Codolio (@${codolio.handle})`}
                title={`Codolio — @${codolio.handle}`}
                className="w-8 h-8 inline-flex items-center justify-center border border-border bg-bg hover:bg-surface hover:border-accent text-ink hover:text-accent-text transition-colors"
              >
                <SocialIcon id="codolio" className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <m.div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-left pointer-events-none"
      />
    </header>
  );
}
