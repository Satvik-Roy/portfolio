"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import { personal } from "@/data/personal";
import { competitiveProfiles } from "@/data/profiles";
import { flagshipProjects } from "@/data/projects";
import { dispatchFocusSection } from "@/lib/focusEvents";
import { usePortfolio, type WorkbenchTabId } from "./PortfolioProvider";

export function CommandPalette() {
  const {
    theme,
    toggleTheme,
    commandOpen,
    setCommandOpen,
    setActiveTab,
    jumpToWorkbench,
    copyEmail,
    copiedEmail,
  } = usePortfolio();
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState<string>("");

  const handleOpenChange = (open: boolean) => {
    setCommandOpen(open);
    if (!open) {
      setSearch("");
    }
  };

  const navigateToSection = (hash: string, workbenchTab?: WorkbenchTabId) => {
    handleOpenChange(false);

    if (hash === "#contact") {
      const target = document.getElementById("contact");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      dispatchFocusSection({ sectionId: "contact" });
      return;
    }

    if (pathname === "/") {
      if (workbenchTab) {
        jumpToWorkbench(workbenchTab);
      } else {
        const id = hash.replace(/^#/, "");
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (id === "systems" || id === "dossier") {
          dispatchFocusSection({ sectionId: id });
        }
      }
      return;
    }

    if (workbenchTab) {
      setActiveTab(workbenchTab);
    }
    router.push(`/${hash}`);
  };

  const navigateToRoute = (href: string) => {
    handleOpenChange(false);
    router.push(href);
  };

  const openExternal = (url: string) => {
    handleOpenChange(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const codolioProfile = competitiveProfiles.find((p) => p.id === "codolio");

  return (
    <>
      <Command.Dialog
        open={commandOpen}
        onOpenChange={handleOpenChange}
        loop
        label="Portfolio specification command menu"
        overlayClassName="fixed inset-0 z-50 bg-[var(--scrim)]"
        contentClassName="fixed left-1/2 top-[14vh] z-50 w-[calc(100vw-2rem)] max-w-[600px] -translate-x-1/2 border border-border bg-bg text-ink"
      >
        {/* Modal Spec Header */}
        <div className="border-b border-border bg-surface px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
              SPEC COMMAND PALETTE
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            ESC TO CLOSE · ↑↓ NAVIGATE · ↵ SELECT
          </span>
        </div>

        {/* Search Input */}
        <div className="border-b border-border focus-within:border-accent px-4 py-3 flex items-center gap-2 transition-colors">
          <span className="font-mono text-xs text-accent-text font-semibold">&gt;</span>
          <Command.Input
            value={search}
            onValueChange={setSearch}
            placeholder="Jump to systems, benchmark ledger, case studies, or copy email…"
            className="w-full bg-transparent text-sm font-mono text-ink placeholder:text-muted focus:outline-none"
          />
        </div>

        <Command.List className="max-h-[360px] overflow-y-auto overscroll-contain p-2 space-y-2">
          <Command.Empty className="px-4 py-8 text-center font-mono text-xs uppercase tracking-[0.08em] text-muted">
            NO MATCHING SPECIFICATION ENTRY
          </Command.Empty>

          <Command.Group
            heading="SECTIONS & WORKBENCH"
            className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-muted"
          >
            <Command.Item
              value="01 Selected Systems Deployments"
              onSelect={() => navigateToSection("#systems")}
              className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
            >
              <span className="flex items-center gap-2">
                <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                <span>01 / Selected Systems &amp; Deployments</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            </Command.Item>

            <Command.Item
              value="02.1 Capability Matrix Skills"
              onSelect={() => navigateToSection("#dossier", "capabilities")}
              className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
            >
              <span className="flex items-center gap-2">
                <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                <span>02.1 / Workbench: Capability Matrix</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            </Command.Item>

            <Command.Item
              value="02.2 Benchmark Ledger Metrics Telemetry"
              onSelect={() => navigateToSection("#dossier", "benchmarks")}
              className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
            >
              <span className="flex items-center gap-2">
                <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                <span>02.2 / Workbench: Benchmark Ledger</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            </Command.Item>

            <Command.Item
              value="02.3 Competitive Programming Codolio LeetCode CodeForces"
              onSelect={() => navigateToSection("#dossier", "profiles")}
              className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
            >
              <span className="flex items-center gap-2">
                <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                <span>02.3 / Workbench: Competitive Profiles</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            </Command.Item>

            <Command.Item
              value="02.4 Background Education Honors SRMIST"
              onSelect={() => navigateToSection("#dossier", "background")}
              className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
            >
              <span className="flex items-center gap-2">
                <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                <span>02.4 / Workbench: Background &amp; Honors</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            </Command.Item>

            <Command.Item
              value="03 Direct Contact Footer"
              onSelect={() => navigateToSection("#contact")}
              className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
            >
              <span className="flex items-center gap-2">
                <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                <span>03 / Contact Channel</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            </Command.Item>
          </Command.Group>

          <Command.Separator className="h-[1px] bg-border my-1" />

          <Command.Group
            heading="CASE STUDIES"
            className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-muted"
          >
            {flagshipProjects.map((project) => (
              <Command.Item
                key={project.slug}
                value={`${project.name} ${project.tagline} ${project.stack.join(" ")}`}
                onSelect={() => navigateToRoute(`/work/${project.slug}`)}
                className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
              >
                <span className="flex items-center gap-2">
                  <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                  <span>
                    {project.codename} — {project.tagline}
                  </span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Separator className="h-[1px] bg-border my-1" />

          <Command.Group
            heading="SYSTEM ACTIONS"
            className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-muted"
          >
            <Command.Item
              value="copy email roysatvik2507@gmail.com"
              keywords={["copy", "email", "clipboard"]}
              onSelect={() => {
                void copyEmail();
                handleOpenChange(false);
              }}
              className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
            >
              <span className="flex items-center gap-2">
                <Copy className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                <span>Copy Email ({personal.email})</span>
              </span>
              <span className="font-mono text-[11px] uppercase text-muted">
                CLIPBOARD
              </span>
            </Command.Item>

            <Command.Item
              value="toggle theme warm paper industrial charcoal light dark"
              keywords={[
                "toggle",
                "theme",
                "warm paper",
                "industrial charcoal",
                "dark",
                "light",
              ]}
              onSelect={() => {
                toggleTheme();
                handleOpenChange(false);
              }}
              className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
            >
              <span className="flex items-center gap-2">
                {theme === "dark" ? (
                  <Sun className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                )}
                <span>
                  Toggle Theme —{" "}
                  {theme === "dark" ? "WARM PAPER (Light)" : "INDUSTRIAL CHARCOAL (Dark)"}
                </span>
              </span>
              <span className="font-mono text-[11px] uppercase text-muted">
                THEME
              </span>
            </Command.Item>
          </Command.Group>

          <Command.Separator className="h-[1px] bg-border my-1" />

          <Command.Group
            heading="EXTERNAL LINKS"
            className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-muted"
          >
            {personal.links.map((link) => (
              <Command.Item
                key={link.id}
                value={`Open ${link.label} ${link.handle}`}
                onSelect={() => openExternal(link.url)}
                className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
              >
                <span className="flex items-center gap-2">
                  <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                  <span>
                    {link.label} ({link.handle})
                  </span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              </Command.Item>
            ))}

            {codolioProfile && (
              <Command.Item
                value={`Open Codolio ${codolioProfile.handle}`}
                onSelect={() => openExternal(codolioProfile.url)}
                className="flex items-center justify-between gap-2 px-3 py-2 border border-transparent cursor-pointer font-mono text-xs text-ink"
              >
                <span className="flex items-center gap-2">
                  <span className="cmdk-indicator w-1.5 h-1.5 bg-border" />
                  <span>Codolio (@{codolioProfile.handle})</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              </Command.Item>
            )}
          </Command.Group>
        </Command.List>
      </Command.Dialog>

      {/* Clipboard Toast Feedback */}
      {copiedEmail && (
        <div
          role="status"
          aria-live="polite"
          data-testid="copy-toast"
          className="fixed bottom-5 right-5 z-50 border border-border bg-accent text-accent-ink px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] flex items-center gap-2"
        >
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span>COPIED {personal.email} TO CLIPBOARD</span>
        </div>
      )}
    </>
  );
}
