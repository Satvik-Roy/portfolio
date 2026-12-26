"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { capabilities } from "@/data/capabilities";
import { personal } from "@/data/personal";
import { codolioSummary, competitiveProfiles } from "@/data/profiles";
import { flagshipProjects } from "@/data/projects";
import { useFocusFlash } from "@/lib/useFocusFlash";
import { usePortfolio, type WorkbenchTabId } from "./PortfolioProvider";

const VALID_WORKBENCH_TABS: readonly WorkbenchTabId[] = [
  "capabilities",
  "benchmarks",
  "profiles",
  "background",
];

function isWorkbenchTabId(value: string): value is WorkbenchTabId {
  return (VALID_WORKBENCH_TABS as readonly string[]).includes(value);
}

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
  const { activeTab, setActiveTab } = usePortfolio();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const flashing = useFocusFlash("dossier", (detail) => {
    if (detail.tabId && isWorkbenchTabId(detail.tabId)) {
      setActiveTab(detail.tabId);
    }
  });

  const activeTabMeta = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <section
      id="dossier"
      aria-labelledby="workbench-heading"
      className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition scroll-mt-4 lg:scroll-mt-[76px]"
    >
      {/* Workbench Header */}
      <div
        data-testid="workbench-header-strip"
        data-focus-flash={flashing ? "true" : "false"}
        className={`border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 ${
          flashing ? "spec-focus-flash" : ""
        }`}
      >
        <h2
          id="workbench-heading"
          className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink text-balance"
        >
          ENGINEERING WORKBENCH{" "}
          <span className="whitespace-nowrap">{"//\u00A0TECHNICAL"}</span>{" "}
          DOSSIER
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
              className={`relative px-5 py-4 text-left font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                isSelected
                  ? "bg-surface text-ink font-semibold"
                  : "bg-bg text-muted hover:text-ink hover:bg-surface"
              }`}
            >
              {isSelected && (
                <m.span
                  layoutId="workbench-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                  transition={{ duration: 0.2 }}
                />
              )}
              <span className="text-accent-text mr-1.5">{tab.code} /</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div className="min-h-[300px]">
        <AnimatePresence mode="wait">
          <m.div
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
                    className="bg-bg p-6 sm:p-7 flex flex-col justify-between gap-4 min-w-0"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text font-semibold">
                          {cap.domain}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.05em] border border-border px-2.5 py-0.5 bg-surface/60 text-ink">
                          {cap.proof.metricBadge}
                        </span>
                      </div>
                      <h3 className="font-mono text-sm sm:text-[15px] font-semibold text-ink mt-3 text-balance">
                        {cap.skill}
                      </h3>
                      <p className="font-sans text-sm leading-[1.6] text-muted mt-2 text-pretty">
                        {cap.summary}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-border/60 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-sans text-sm text-ink">
                        Proof:{" "}
                        <span className="text-muted">{cap.proof.evidence}</span>
                      </span>
                      <Link
                        href={`/work/${cap.proof.projectSlug}`}
                        className="min-h-[28px] inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.08em] font-semibold text-ink hover:text-accent-text transition-colors shrink-0"
                      >
                        <span>{cap.proof.projectName}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "benchmarks" && (
              <div className="divide-y divide-border">
                {flagshipProjects.map((project) => (
                  <div key={project.slug} className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-border">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="bg-accent text-accent-ink px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">
                          {project.codename}
                        </span>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                          {project.tagline}
                        </span>
                      </div>
                      <Link
                        href={`/work/${project.slug}`}
                        className="min-h-[28px] inline-flex items-center font-mono text-xs uppercase tracking-[0.08em] text-ink hover:text-accent-text transition-colors"
                      >
                        CASE STUDY →
                      </Link>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-border text-muted font-mono text-[11px] uppercase tracking-[0.08em]">
                            <th className="py-3 pr-4 font-medium">SUBSYSTEM</th>
                            <th className="py-3 pr-4 font-medium">METRIC</th>
                            <th className="py-3 pr-4 font-medium">MEASURED</th>
                            <th className="py-3 pr-4 font-medium">VERIFICATION</th>
                            <th className="py-3 font-medium">GUARANTEED INVARIANT</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50 text-sm">
                          {project.benchmarks.map((row) => (
                            <tr key={row.id}>
                              <td className="py-3.5 pr-4 font-mono text-xs text-ink whitespace-nowrap">
                                {row.subsystem}
                              </td>
                              <td className="py-3.5 pr-4 font-sans text-sm text-muted">
                                {row.metric}
                              </td>
                              <td className="py-3.5 pr-4 font-mono text-sm font-semibold tabular-nums text-accent-text whitespace-nowrap">
                                {row.measured}
                              </td>
                              <td className="py-3.5 pr-4 font-mono text-[11px] uppercase text-muted whitespace-nowrap">
                                {row.verificationScope}
                              </td>
                              <td className="py-3.5 font-sans text-sm text-ink">
                                {row.invariant}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile stacked rows */}
                    <div className="md:hidden divide-y divide-border/60">
                      {project.benchmarks.map((row) => (
                        <div key={row.id} className="py-3.5 space-y-1.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-ink">
                              {row.metric}
                            </span>
                            <span className="font-mono text-sm font-semibold tabular-nums text-accent-text shrink-0">
                              {row.measured}
                            </span>
                          </div>
                          <div className="font-mono text-[11px] uppercase text-muted">
                            {row.subsystem} · {row.verificationScope}
                          </div>
                          <div className="font-sans text-sm text-muted">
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
                {/* Compact 3-Cell Headline Telemetry Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-[1px] bg-border border-b border-border">
                  <div className="bg-bg px-6 py-5 min-w-0">
                    <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">
                      {codolioSummary.totalSolved}
                    </div>
                    <div className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent-text mt-1">
                      QUESTIONS SOLVED
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted mt-1">
                      {codolioSummary.activeDays} ACTIVE DAYS ·{" "}
                      {codolioSummary.totalSubmissions.toLocaleString("en-US")} SUBMISSIONS
                    </div>
                  </div>

                  <div className="bg-bg px-6 py-5 min-w-0">
                    <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">
                      {codolioSummary.maxStreak}-DAY
                    </div>
                    <div className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent-text mt-1">
                      MAX STREAK
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted mt-1">
                      CONSISTENT PROBLEM-SOLVING CADENCE
                    </div>
                  </div>

                  <div className="bg-bg px-6 py-5 min-w-0">
                    <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">
                      {codolioSummary.contestsAttended}
                    </div>
                    <div className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent-text mt-1">
                      CONTESTS ATTENDED
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted mt-1">
                      CODECHEF · ATCODER · LEETCODE
                    </div>
                  </div>
                </div>

                <div className="px-6 py-3 border-b border-border bg-bg flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    PLATFORM TELEMETRY LEDGER {"//"} 06 HANDLES
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                    {codolioSummary.sourceLabel}
                  </span>
                </div>

                <div className="divide-y divide-border">
                  {competitiveProfiles.map((profile) => {
                    const statParts: string[] = [];
                    if (profile.isAggregator) {
                      statParts.push(
                        `${profile.solvedCount} SOLVED`,
                        `${codolioSummary.activeDays} ACTIVE DAYS`,
                        `${codolioSummary.totalSubmissions.toLocaleString("en-US")} SUBS`
                      );
                    } else {
                      if (profile.solvedCount !== null) {
                        statParts.push(
                          profile.breakdown
                            ? `${profile.solvedCount} (${profile.breakdown})`
                            : `${profile.solvedCount} SOLVED`
                        );
                      }
                      if (profile.ratingDisplay) {
                        statParts.push(profile.ratingDisplay);
                      }
                      if (profile.contests !== null) {
                        statParts.push(`${profile.contests} CONTESTS`);
                      }
                    }

                    return (
                      <div
                        key={profile.id}
                        data-testid={`profile-row-${profile.id}`}
                        className="px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-4 items-center"
                      >
                        <div className="lg:col-span-3 flex flex-wrap items-center gap-2 min-w-0">
                          <span className="font-mono text-xs text-muted">
                            {profile.index}
                          </span>
                          <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-ink">
                            {profile.platform}
                          </span>
                          {profile.isAggregator && (
                            <span className="bg-accent text-accent-ink px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em]">
                              AGGREGATOR
                            </span>
                          )}
                          {profile.rankTier && (
                            <span className="border border-accent text-accent-text px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em]">
                              {profile.rankTier}
                            </span>
                          )}
                        </div>

                        <div className="lg:col-span-2 font-mono text-xs sm:text-sm text-ink truncate">
                          @{profile.handle}
                        </div>

                        <div className="lg:col-span-2 font-sans text-sm text-muted truncate">
                          {profile.focus}
                        </div>

                        <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-3 min-w-0">
                          <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-ink tabular-nums sm:whitespace-nowrap">
                            {statParts.length > 0
                              ? statParts.join(" · ")
                              : "EXTERNAL PROFILE"}
                          </span>
                          <a
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`profile-open-${profile.id}`}
                            className="min-h-[28px] inline-flex items-center gap-1 border border-border bg-surface/60 hover:bg-accent hover:text-accent-ink px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors shrink-0 whitespace-nowrap"
                          >
                            <span>OPEN</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "background" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-border">
                {/* Academic Record */}
                <div className="lg:col-span-6 bg-bg p-6 sm:p-7 space-y-5 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-border/60">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text font-semibold">
                        ACADEMIC RECORD
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                        {personal.education.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium uppercase text-ink text-balance">
                        {personal.education.institution}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted mt-1.5">
                        {personal.education.campus} Campus
                      </p>
                    </div>
                  </div>

                  <div
                    className={`border border-border grid grid-cols-1 ${
                      personal.education.cgpa !== null
                        ? "sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border"
                        : ""
                    }`}
                  >
                    <div className="p-4">
                      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                        DEGREE &amp; FOCUS
                      </div>
                      <div className="font-mono text-xs sm:text-sm font-semibold text-ink mt-1.5">
                        {personal.education.degree}
                      </div>
                      <p className="font-sans text-sm text-muted mt-1">
                        Distributed systems, storage concurrency, and AI execution infrastructure.
                      </p>
                    </div>

                    {personal.education.cgpa !== null && (
                      <div className="p-4 flex flex-col justify-center bg-surface/35">
                        <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                          CGPA (3-SEM AVG)
                        </div>
                        <div className="font-mono text-2xl font-semibold tabular-nums text-accent-text mt-1.5">
                          {personal.education.cgpa}
                        </div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-muted mt-1">
                          CUMULATIVE AVERAGE
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Honors & Engineering Dossier */}
                <div className="lg:col-span-6 bg-bg p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-border/60">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text font-semibold">
                        HONORS &amp; DOSSIER SUMMARY
                      </span>
                    </div>

                    {personal.honors.map((honor) => (
                      <div
                        key={honor.id}
                        className="border border-border bg-surface/50 p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-ink">
                            {honor.title}
                          </span>
                          <span className="bg-accent text-accent-ink px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em]">
                            {honor.issuer}
                          </span>
                        </div>
                        <p className="font-sans text-sm text-muted mt-2">
                          {honor.detail}
                        </p>
                      </div>
                    ))}

                    <p className="font-sans text-sm sm:text-[15px] leading-[1.65] text-muted text-pretty">
                      {personal.dossierBio}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
