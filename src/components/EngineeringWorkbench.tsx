"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { capabilities } from "@/data/capabilities";
import { personal } from "@/data/personal";
import { competitiveProfiles } from "@/data/profiles";
import { flagshipProjects } from "@/data/projects";
import { usePortfolio, type WorkbenchTabId } from "./PortfolioProvider";

interface TabDef {
  readonly id: WorkbenchTabId;
  readonly code: string;
  readonly label: string;
}

const tabs: readonly TabDef[] = [
  { id: "capabilities", code: "01", label: "CAPABILITY MATRIX" },
  { id: "benchmarks", code: "02", label: "BENCHMARK LEDGER" },
  { id: "profiles", code: "03", label: "COMPETITIVE PROGRAMMING" },
  { id: "background", code: "04", label: "BACKGROUND & HONORS" },
];

export function EngineeringWorkbench() {
  const { activeTab, setActiveTab, copyEmail, copiedEmail } = usePortfolio();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const activeTabMeta = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <section
      id="dossier"
      aria-labelledby="workbench-heading"
      className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition scroll-mt-4"
    >
      {/* Workbench Header */}
      <div className="border-b border-border bg-surface/60 px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="workbench-heading"
          className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink"
        >
          ENGINEERING WORKBENCH // TECHNICAL DOSSIER
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
          VIEW [{activeTabMeta.code}] · {activeTabMeta.label}
        </span>
      </div>

      {/* Sliding Tab Strip */}
      <div
        role="tablist"
        aria-label="Engineering workbench sections"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border border-b border-border"
      >
        {tabs.map((tab) => {
          const isSelected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`workbench-panel-${tab.id}`}
              id={`workbench-tab-${tab.id}`}
              data-testid={`workbench-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-5 py-3.5 text-left font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                isSelected
                  ? "bg-surface text-ink font-semibold"
                  : "bg-bg text-muted hover:text-ink hover:bg-surface/40"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="workbench-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                  transition={{ duration: 0.2 }}
                />
              )}
              <span className="text-accent mr-1.5">{tab.code} /</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div className="min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id={`workbench-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`workbench-tab-${activeTab}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {activeTab === "capabilities" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-border">
                {capabilities.map((cap) => (
                  <div
                    key={cap.id}
                    className="bg-bg p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent font-semibold">
                          {cap.domain}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em] border border-border px-2 py-0.5 bg-surface/60 text-ink">
                          {cap.proof.metricBadge}
                        </span>
                      </div>
                      <h3 className="font-mono text-sm font-semibold text-ink mt-2.5">
                        {cap.skill}
                      </h3>
                      <p className="font-sans text-xs sm:text-[13px] leading-[1.55] text-muted mt-1.5">
                        {cap.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-sans text-xs text-ink">
                        Proof:{" "}
                        <span className="text-muted">{cap.proof.evidence}</span>
                      </span>
                      <Link
                        href={`/work/${cap.proof.projectSlug}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-ink hover:text-accent transition-colors shrink-0"
                      >
                        <span>{cap.proof.projectName}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "benchmarks" && (
              <div className="divide-y divide-border">
                {flagshipProjects.map((project) => (
                  <div key={project.slug} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                      <div className="flex items-center gap-2.5">
                        <span className="bg-accent text-accent-ink px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
                          {project.codename}
                        </span>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                          {project.tagline}
                        </span>
                      </div>
                      <Link
                        href={`/work/${project.slug}`}
                        className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
                      >
                        CASE STUDY →
                      </Link>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-border text-muted font-mono text-[10px] uppercase tracking-[0.08em]">
                            <th className="py-2.5 pr-4 font-medium">SUBSYSTEM</th>
                            <th className="py-2.5 pr-4 font-medium">METRIC</th>
                            <th className="py-2.5 pr-4 font-medium">MEASURED</th>
                            <th className="py-2.5 pr-4 font-medium">VERIFICATION</th>
                            <th className="py-2.5 font-medium">GUARANTEED INVARIANT</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50 text-xs">
                          {project.benchmarks.map((row) => (
                            <tr key={row.id}>
                              <td className="py-3 pr-4 font-mono text-[11px] text-ink whitespace-nowrap">
                                {row.subsystem}
                              </td>
                              <td className="py-3 pr-4 font-sans text-muted">
                                {row.metric}
                              </td>
                              <td className="py-3 pr-4 font-mono text-xs font-semibold tabular-nums text-accent whitespace-nowrap">
                                {row.measured}
                              </td>
                              <td className="py-3 pr-4 font-mono text-[10px] uppercase text-muted whitespace-nowrap">
                                {row.phase}
                              </td>
                              <td className="py-3 font-sans text-ink">
                                {row.invariant}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile stacked rows (prevents horizontal overflow at 390px) */}
                    <div className="md:hidden divide-y divide-border/60">
                      {project.benchmarks.map((row) => (
                        <div key={row.id} className="py-3 space-y-1.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-ink">
                              {row.metric}
                            </span>
                            <span className="font-mono text-xs font-semibold tabular-nums text-accent shrink-0">
                              {row.measured}
                            </span>
                          </div>
                          <div className="font-mono text-[10px] uppercase text-muted">
                            {row.subsystem} · {row.phase}
                          </div>
                          <div className="font-sans text-xs text-muted">
                            {row.invariant}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "profiles" && (
              <div>
                <div className="px-6 py-3 border-b border-border bg-surface/40 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                    VERIFIED HANDLES // 06 PLATFORMS
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                    RATINGS &amp; COUNTS LEFT NULL UNTIL LIVE SYNC — ZERO FABRICATION
                  </span>
                </div>

                <div className="divide-y divide-border">
                  {competitiveProfiles.map((profile) => (
                    <div
                      key={profile.id}
                      className="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center"
                    >
                      <div className="sm:col-span-3 flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-[11px] text-muted">
                          {profile.index}
                        </span>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                          {profile.platform}
                        </span>
                        {profile.isAggregator && (
                          <span className="bg-accent text-accent-ink px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em]">
                            AGGREGATOR
                          </span>
                        )}
                      </div>

                      <div className="sm:col-span-3 font-mono text-xs text-ink truncate">
                        @{profile.handle}
                      </div>

                      <div className="sm:col-span-4 font-sans text-xs text-muted">
                        {profile.focus}
                      </div>

                      <div className="sm:col-span-2 flex sm:justify-end items-center gap-3">
                        <span className="font-mono text-[10px] uppercase text-muted">
                          {profile.rating !== null
                            ? `${profile.rating} RTG`
                            : "LIVE PROFILE"}
                        </span>
                        <a
                          href={profile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 border border-border bg-surface/60 hover:bg-accent hover:text-accent-ink px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors shrink-0"
                        >
                          <span>OPEN</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "background" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-border">
                {/* Academic Record */}
                <div className="lg:col-span-6 bg-bg p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border/60">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent font-semibold">
                      ACADEMIC RECORD
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                      {personal.education.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium uppercase text-ink">
                      {personal.education.institution}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted mt-1">
                      {personal.education.degree} · {personal.education.campus}
                    </p>
                  </div>

                  <div className="border border-border grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                    <div className="p-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        CGPA (3-SEM AVG)
                      </div>
                      <div className="font-mono text-xs font-semibold uppercase text-ink mt-1">
                        {personal.education.cgpa !== null
                          ? personal.education.cgpa.toFixed(2)
                          : personal.education.cgpaNote}
                      </div>
                    </div>
                    <div className="p-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        AVAILABILITY
                      </div>
                      <div className="font-mono text-xs font-semibold uppercase text-accent mt-1">
                        {personal.status}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Honors & Summary */}
                <div className="lg:col-span-6 bg-bg p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border/60">
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent font-semibold">
                        HONORS &amp; DOSSIER SUMMARY
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        {personal.location}
                      </span>
                    </div>

                    {personal.honors.map((honor) => (
                      <div
                        key={honor.id}
                        className="border border-border bg-surface/50 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                            {honor.title}
                          </span>
                          <span className="bg-accent text-accent-ink px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em]">
                            {honor.issuer}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-muted mt-1.5">
                          {honor.detail}
                        </p>
                      </div>
                    ))}

                    <p className="font-sans text-sm leading-[1.6] text-muted">
                      {personal.dossierBio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-2 border border-border bg-surface/60 hover:bg-surface px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          <span>COPIED {personal.email}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          <span>COPY {personal.email}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={personal.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:text-accent"
                    >
                      <span>GITHUB PROFILE</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
