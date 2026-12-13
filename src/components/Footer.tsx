"use client";

import React from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { personal } from "@/data/personal";
import { competitiveProfiles } from "@/data/profiles";
import { usePortfolio } from "./PortfolioProvider";

export function Footer() {
  const { copyEmail, copiedEmail } = usePortfolio();
  const codolio = competitiveProfiles.find((p) => p.id === "codolio");

  return (
    <footer
      id="contact"
      aria-label="Contact and specification footer"
      className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition scroll-mt-4"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {/* Left: Direct Status */}
        <div className="lg:col-span-4 px-6 py-5 flex flex-col justify-between gap-2 min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            03 / DIRECT CHANNEL
          </div>
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink">
            {personal.displayName} · {personal.location}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent font-semibold">
            {personal.status}
          </div>
        </div>

        {/* Center: One-Click Copy Email */}
        <div className="lg:col-span-4 px-6 py-5 flex flex-col justify-between gap-2.5 min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            ELECTRONIC DISPATCH (CLICK TO COPY)
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyEmail}
              data-testid="footer-copy-email"
              className="inline-flex items-center gap-2 border border-border bg-surface/70 hover:bg-accent hover:text-accent-ink px-3 py-2 font-mono text-xs font-semibold text-ink transition-colors cursor-pointer max-w-full"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>COPIED ✓</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{personal.email}</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-1 border border-border bg-bg hover:bg-surface px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink transition-colors"
            >
              <span>MAIL</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: External Channels & Copyright */}
        <div className="lg:col-span-4 px-6 py-5 flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-4">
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
            {codolio && (
              <a
                href={codolio.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
              >
                <span>Codolio</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/50 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
            <span>© 2026 SATVIK ROY</span>
            <span>SPEC-SHEET // NEXT.JS APP ROUTER</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
