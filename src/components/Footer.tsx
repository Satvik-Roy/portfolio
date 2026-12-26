"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { personal } from "@/data/personal";
import { competitiveProfiles } from "@/data/profiles";
import { useFocusFlash } from "@/lib/useFocusFlash";
import { usePortfolio } from "./PortfolioProvider";
import { SocialIcon } from "./SocialIcons";

export function Footer() {
  const { copyEmail } = usePortfolio();
  const flashing = useFocusFlash("contact");
  const codolio = competitiveProfiles.find((p) => p.id === "codolio");
  const [inlineCopied, setInlineCopied] = useState<boolean>(false);
  const inlineTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (inlineTimerRef.current !== null) {
        window.clearTimeout(inlineTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    await copyEmail();
    setInlineCopied(true);
    if (inlineTimerRef.current !== null) {
      window.clearTimeout(inlineTimerRef.current);
    }
    inlineTimerRef.current = window.setTimeout(() => {
      setInlineCopied(false);
      inlineTimerRef.current = null;
    }, 1600);
  }, [copyEmail]);

  return (
    <footer
      id="contact"
      aria-label="Contact and links footer"
      data-focus-flash={flashing ? "true" : "false"}
      className={`w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition scroll-mt-4 lg:scroll-mt-[76px] ${
        flashing ? "spec-focus-flash" : ""
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {/* Left: Identity */}
        <div className="lg:col-span-4 px-6 py-5 flex flex-col justify-between gap-1.5 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            03 / CONTACT
          </div>
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink">
            {personal.displayName}
          </div>
          <p className="font-sans text-sm text-muted">
            {personal.title}
          </p>
        </div>

        {/* Center: Click-to-Copy Email + Mail Link */}
        <div className="lg:col-span-4 px-6 py-5 flex flex-col justify-between gap-2.5 min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            EMAIL
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                void handleCopyEmail();
              }}
              data-testid="footer-copy-email"
              data-copied={inlineCopied ? "true" : "false"}
              data-focus-flash={flashing ? "true" : "false"}
              title="Copy email address"
              className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer max-w-full ${
                inlineCopied
                  ? "border-accent bg-bg text-ink"
                  : "border-border bg-surface/70 hover:bg-accent hover:text-accent-ink text-ink"
              } ${flashing ? "spec-focus-flash" : ""}`}
            >
              {inlineCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0 text-accent-text" aria-hidden="true" />
                  <span>COPIED</span>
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
              aria-label={`Email ${personal.email}`}
              title={`Email ${personal.email}`}
              className="w-9 h-9 inline-flex items-center justify-center border border-border bg-bg hover:bg-surface hover:border-accent text-ink hover:text-accent-text transition-colors shrink-0"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Social Icon Buttons & Copyright */}
        <div className="lg:col-span-4 px-6 py-5 flex flex-col justify-between gap-3 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {personal.links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (${link.handle})`}
                title={`${link.label} — ${link.handle}`}
                className="w-9 h-9 inline-flex items-center justify-center border border-border bg-bg hover:bg-surface hover:border-accent text-ink hover:text-accent-text transition-colors"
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
                className="w-9 h-9 inline-flex items-center justify-center border border-border bg-bg hover:bg-surface hover:border-accent text-ink hover:text-accent-text transition-colors"
              >
                <SocialIcon id="codolio" className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="pt-2 border-t border-border/50 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            © 2026 SATVIK ROY
          </div>
        </div>
      </div>
    </footer>
  );
}
