"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Command as CommandIcon } from "lucide-react";
import { personal } from "@/data/personal";
import { usePortfolio } from "./PortfolioProvider";

const navItems = [
  { code: "01", label: "SYSTEMS", href: "/#systems" },
  { code: "02", label: "DOSSIER", href: "/#dossier" },
  { code: "03", label: "CONTACT", href: "/#contact" },
] as const;

export function Header() {
  const { theme, toggleTheme, setCommandOpen } = usePortfolio();
  const isDark = theme === "dark";

  return (
    <header className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {/* Left Spec Cell: Identity + Coordinates + Active Indicator */}
        <div className="lg:col-span-4 px-5 py-3.5 flex flex-col justify-between gap-1.5 min-w-0">
          <div className="flex items-baseline justify-between gap-3">
            <Link
              href="/"
              className="font-mono text-sm font-semibold tracking-[0.14em] uppercase text-ink hover:text-accent transition-colors"
            >
              {personal.displayName}
            </Link>
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted shrink-0">
              REV // 2026.1
            </span>
          </div>
          <p className="font-sans text-xs text-muted truncate">
            {personal.title}
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 bg-accent" />
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.06em] text-ink">
              {personal.activeTag}
            </span>
          </div>
        </div>

        {/* Center Spec Cell: Section Indices + Command Palette Trigger */}
        <nav
          aria-label="Primary specification navigation"
          className="lg:col-span-4 px-5 py-3 flex flex-wrap items-center justify-between gap-2 min-w-0"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {navItems.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="font-mono text-[11px] tracking-[0.08em] uppercase text-ink hover:text-accent transition-colors whitespace-nowrap"
              >
                <span className="text-muted mr-1">{item.code} /</span>
                {item.label}
              </Link>
            ))}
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

        {/* Right Spec Cell: Theme Switch + Social Channels */}
        <div className="lg:col-span-4 px-5 py-3 flex flex-col justify-between gap-2 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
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
                className={`font-mono text-[10px] tracking-[0.08em] uppercase transition-colors ${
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
                className={`font-mono text-[10px] tracking-[0.08em] uppercase transition-colors ${
                  isDark ? "text-ink font-semibold" : "text-muted"
                }`}
              >
                INDUSTRIAL CHARCOAL
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border/50 pt-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              CHANNELS:
            </span>
            <div className="flex items-center gap-3 flex-wrap">
              {personal.links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
