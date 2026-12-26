"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileCode2, ShieldCheck } from "lucide-react";
import type { CaseStudyData } from "@/data/caseStudies";
import { getFlagshipBySlug, type FlagshipProject } from "@/data/projects";
import { hasRuntimeMedia, type ProjectMedia } from "@/lib/projectMediaTypes";
import { ProjectCardMedia } from "./ProjectCardMedia";

interface CaseStudyViewProps {
  readonly project: FlagshipProject;
  readonly caseStudy: CaseStudyData;
  readonly media: ProjectMedia | null;
  readonly simulator: React.ReactNode;
}

export function CaseStudyView({
  project,
  caseStudy,
  media,
  simulator,
}: CaseStudyViewProps) {
  const [activeStep, setActiveStep] = useState<string>(caseStudy.stages[0].step);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isRuntime = hasRuntimeMedia(media);

  const currentStage =
    caseStudy.stages.find((stage) => stage.step === activeStep) ??
    caseStudy.stages[0];

  const nextProject = getFlagshipBySlug(caseStudy.nextSlug);

  return (
    <article className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="min-h-[28px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-ink hover:text-accent-text transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>BACK TO INDEX</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] border border-border px-2.5 py-0.5 bg-bg text-ink">
            CASE STUDY {"//"} {caseStudy.caseNumber}
          </span>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[28px] inline-flex items-center gap-1.5 bg-accent text-accent-ink border border-border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] hover:brightness-95 transition-[filter]"
          >
            <span>VIEW GITHUB REPO</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Editorial Header + 4-Cell Headline Metric Strip + Media Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border border-b border-border">
        {/* Left: Editorial Overview */}
        <div className="lg:col-span-6 p-7 sm:p-9 lg:p-11 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/50">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text font-semibold">
                {project.codename}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                {project.verificationTag}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-medium uppercase tracking-[-0.02em] leading-[1.02] text-ink mt-5 text-balance">
              {project.name}
            </h1>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent-text font-semibold mt-2 text-pretty">
              {project.tagline}
            </p>

            {/* Problem & Architecture Summary */}
            <div className="mt-6 space-y-5">
              <div className="border-l-2 border-accent pl-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  ENGINEERING PROBLEM
                </div>
                <p className="font-sans text-[15px] leading-[1.65] text-ink mt-1.5 text-pretty">
                  {caseStudy.problemStatement}
                </p>
              </div>

              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  ARCHITECTURE SPECIFICATION
                </div>
                <p className="font-sans text-[15px] leading-[1.65] text-muted mt-1.5 text-pretty">
                  {caseStudy.architectureOverview}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="bg-surface text-ink/85 border border-border font-mono text-[11px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-[2px]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* 1px-Bordered 3-Row Specification Summary Table */}
            <div className="mt-7 border border-border">
              <div className="border-b border-border bg-surface/50 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                SPECIFICATION SUMMARY
              </div>
              <div className="divide-y divide-border">
                {caseStudy.specificationSummary.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-1 sm:gap-3 items-baseline"
                  >
                    <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text font-semibold">
                      {row.label}
                    </span>
                    <span className="sm:col-span-8 font-mono text-xs text-ink">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#dossier"
              className="min-h-[28px] inline-flex items-center font-mono text-xs uppercase tracking-[0.08em] text-ink hover:text-accent-text transition-colors"
            >
              OPEN WORKBENCH LEDGER →
            </Link>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[28px] inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.08em] text-ink hover:text-accent-text transition-colors"
            >
              <span>SOURCE REPOSITORY</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: 4-Cell Headline Metric Strip + Live Media or Blueprint Frame */}
        <div className="lg:col-span-6 bg-blueprint-grid flex flex-col justify-between min-w-0">
          {/* 4-Cell Headline Metric Strip */}
          <div className="border-b border-border bg-bg grid grid-cols-2">
            {project.heroMetrics.map((metric, idx) => {
              const borderRight = idx % 2 === 0 ? "border-r border-border" : "";
              const borderBottom = idx < 2 ? "border-b border-border" : "";
              return (
                <div
                  key={metric.label}
                  className={`p-4 sm:p-5 min-w-0 ${borderRight} ${borderBottom}`}
                >
                  <div className="font-mono text-xl sm:text-2xl font-semibold tabular-nums text-ink">
                    {metric.value}
                    {metric.unit ? (
                      <span className="text-xs font-normal text-muted ml-1">
                        {metric.unit}
                      </span>
                    ) : null}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent-text font-semibold mt-1">
                    {metric.label}
                  </div>
                  <div className="font-sans text-xs text-muted mt-0.5">
                    {metric.context}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Media Frame (Runtime video/poster if present, Blueprint SVG fallback otherwise) */}
          <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 bg-bg px-3.5 py-2.5 border border-border">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink font-semibold">
                {isRuntime
                  ? `RUNTIME // ${project.name.toUpperCase()}`
                  : caseStudy.mediaCaption}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text font-semibold">
                {isRuntime ? "RUNTIME CAPTURE" : "BLUEPRINT SVG"}
              </span>
            </div>

            <ProjectCardMedia
              slug={project.slug}
              name={project.name}
              media={media}
              variant="caseStudy"
              alt={caseStudy.mediaAlt}
            />

            <div className="border border-border bg-bg px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                {project.insetLabel}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink">
                {project.stack.join(" · ")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Architecture Simulator (dynamically split by route) */}
      {simulator}

      {/* Interactive 5-Stage Pipeline Stepper */}
      <section
        aria-labelledby="pipeline-stepper-heading"
        className="border-b border-border"
      >
        <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="pipeline-stepper-heading"
            className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink text-balance"
          >
            {caseStudy.pipelineTitle}
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            SELECT STAGE 01–05 TO INSPECT MECHANISM &amp; INVARIANT
          </span>
        </div>

        {/* Stage Selector Tabs */}
        <div
          role="tablist"
          aria-label={`${project.name} execution pipeline stages`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[1px] bg-border border-b border-border"
        >
          {caseStudy.stages.map((stage) => {
            const isSelected = stage.step === currentStage.step;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`pipeline-panel-${stage.step}`}
                id={`pipeline-tab-${stage.step}`}
                data-testid={`pipeline-stage-${stage.step}`}
                onClick={() => setActiveStep(stage.step)}
                className={`relative p-4 sm:p-5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-surface text-ink"
                    : "bg-bg text-muted hover:text-ink hover:bg-surface"
                }`}
              >
                {isSelected && (
                  <m.span
                    layoutId={`pipeline-indicator-${project.slug}`}
                    className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
                    transition={{ duration: 0.2 }}
                  />
                )}
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text font-semibold">
                  STAGE {stage.step}
                </div>
                <div className="font-mono text-xs font-semibold text-ink mt-1.5 leading-[1.35]">
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div className="p-7 sm:p-9 bg-bg">
          <AnimatePresence mode="wait">
            <m.div
              key={currentStage.step}
              id={`pipeline-panel-${currentStage.step}`}
              role="tabpanel"
              aria-labelledby={`pipeline-tab-${currentStage.step}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-7 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="bg-accent text-accent-ink px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">
                    STAGE {currentStage.step}
                  </span>
                  <h3 className="font-serif text-2xl font-medium uppercase text-ink text-balance">
                    {currentStage.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {currentStage.filePaths.map((file) => (
                    <span
                      key={file}
                      className="inline-flex items-center gap-1.5 border border-border bg-surface/60 px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      <FileCode2 className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                      <span>{file}</span>
                    </span>
                  ))}
                </div>

                <p className="font-sans text-[15px] leading-[1.65] text-muted pt-1 text-pretty">
                  {currentStage.mechanism}
                </p>
              </div>

              <div className="lg:col-span-5 border border-border bg-surface/45 p-5 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>VERIFIED SYSTEM INVARIANT</span>
                </div>
                <p className="font-sans text-[15px] leading-[1.65] text-ink mt-2.5 text-pretty">
                  {currentStage.invariant}
                </p>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Measured Benchmarks & Animated Bar Visualizer */}
      <section
        aria-labelledby="benchmark-visualizer-heading"
        className="border-b border-border"
      >
        <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="benchmark-visualizer-heading"
            className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink text-balance"
          >
            MEASURED BENCHMARKS {"//"} TELEMETRY VISUALIZER
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            ALL FIGURES DIRECTLY RECORDED FROM HARNESS RUNS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {caseStudy.benchmarkGroups.map((group) => (
            <div key={group.id} className="p-7 sm:p-9 space-y-5 min-w-0">
              <div className="pb-3.5 border-b border-border/70">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                  {group.title}
                </h3>
                <p className="font-sans text-sm text-muted mt-1">
                  {group.subtitle}
                </p>
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent-text mt-2">
                  {group.scaleNote}
                </div>
              </div>

              <div className="space-y-4">
                {group.items.map((item, idx) => (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-ink">
                        {item.label}
                      </span>
                      <span
                        className={`font-mono text-xs sm:text-sm font-semibold tabular-nums shrink-0 ${
                          item.highlight ? "text-accent-text" : "text-ink"
                        }`}
                      >
                        {item.valueDisplay}
                      </span>
                    </div>

                    <div className="w-full h-3 border border-border bg-surface/50 overflow-hidden">
                      <m.div
                        initial={{
                          scaleX: prefersReducedMotion ? 1 : 0,
                        }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{
                          duration: 0.55,
                          delay: prefersReducedMotion ? 0 : idx * 0.05,
                          ease: "easeOut",
                        }}
                        style={{
                          width: `${item.ratioPercent}%`,
                        }}
                        className={`h-full min-w-[3px] origin-left ${
                          item.highlight ? "bg-accent" : "bg-ink"
                        }`}
                      />
                    </div>

                    <div className="font-sans text-xs text-muted text-pretty">
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>

              {group.companionCallout ? (
                <div className="mt-5 border border-border bg-surface/50 p-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      {group.companionCallout.label}
                    </div>
                    <div className="font-sans text-xs text-muted mt-1 text-pretty">
                      {group.companionCallout.note}
                    </div>
                  </div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-accent-text shrink-0 whitespace-nowrap">
                    {group.companionCallout.value}{" "}
                    <span className="text-xs font-normal text-muted">
                      {group.companionCallout.unit}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {/* Supplementary Telemetry 4-Cell Spec Strip */}
        <div className="border-t border-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border">
          {caseStudy.supplementaryTelemetry.map((spec) => (
            <div key={spec.label} className="bg-bg p-5 sm:p-6 min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                {spec.label}
              </div>
              <div className="font-mono text-lg sm:text-xl font-semibold tabular-nums text-accent-text mt-1">
                {spec.value}
              </div>
              <div className="font-sans text-sm text-ink mt-1 text-pretty">
                {spec.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Candid Guarantees, Threat Model / Trade-offs & 100x Scaling */}
      <section aria-labelledby="tradeoffs-heading" className="border-b border-border">
        <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="tradeoffs-heading"
            className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink text-balance"
          >
            {caseStudy.tradeoffsHeading}
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            PRODUCTION CONSTRAINTS &amp; NEXT-ORDER BOTTLENECKS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-border">
          {caseStudy.tradeoffs.map((item) => (
            <div key={item.id} className="bg-bg p-6 sm:p-8 space-y-3 min-w-0">
              <span className="inline-block border border-border bg-surface/70 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-text">
                {item.category}
              </span>
              <h3 className="font-mono text-sm sm:text-[15px] font-semibold text-ink text-balance">
                {item.title}
              </h3>
              <p className="font-sans text-sm leading-[1.65] text-muted max-w-[56ch] text-pretty">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Cross-Link Strip */}
      <div className="bg-surface/40 px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-border bg-bg hover:bg-surface px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>BACK TO INDEX</span>
        </Link>

        {nextProject && (
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 bg-accent text-accent-ink border border-border px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:brightness-95 transition-[filter]"
          >
            <span>
              NEXT CASE STUDY: {nextProject.name.toUpperCase()} [{nextProject.index}]
            </span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
