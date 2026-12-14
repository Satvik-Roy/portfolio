import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { archiveProjects, flagshipProjects } from "@/data/projects";
import type { ProjectMediaMap } from "@/lib/projectMedia";
import { ProjectCardMedia } from "./ProjectCardMedia";

interface SelectedProjectsProps {
  readonly mediaMap?: ProjectMediaMap;
}

export function SelectedProjects({ mediaMap }: SelectedProjectsProps) {
  return (
    <section
      id="systems"
      aria-labelledby="selected-systems-heading"
      className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition scroll-mt-4"
    >
      {/* Section Header */}
      <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="selected-systems-heading"
          className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink"
        >
          SELECTED SYSTEMS &amp; DEPLOYMENTS {"//"} 01–02
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
          VERIFIED FLAGSHIP BUILDS + ARCHIVE INDEX
        </span>
      </div>

      {/* 2-Column Side-by-Side Flagship Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {flagshipProjects.map((project) => {
          const mediaSrc = mediaMap?.[project.slug] ?? null;

          return (
            <article
              key={project.slug}
              className="p-7 sm:p-9 flex flex-col justify-between min-w-0"
            >
              <div>
                {/* Kicker + Public Engineering Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                    {project.codename}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] border border-border px-2.5 py-0.5 bg-surface/70 text-ink">
                    {project.verificationTag}
                  </span>
                </div>

                {/* Title + Short Tagline */}
                <h3 className="font-serif text-2xl sm:text-[32px] font-medium uppercase tracking-[-0.015em] leading-[1.08] text-ink mt-4">
                  {project.name}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent font-semibold mt-1.5">
                  {project.tagline}
                </p>

                {/* Short 2-line Summary */}
                <p className="font-sans text-sm sm:text-[15px] leading-[1.6] text-muted mt-3.5">
                  {project.summary}
                </p>

                {/* Sharp Signal Orange [STACK] Badges */}
                <div
                  className="flex flex-wrap gap-2 mt-4"
                  aria-label={`${project.name} technology stack`}
                >
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-block bg-accent text-accent-ink border border-border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em]"
                    >
                      [{tech}]
                    </span>
                  ))}
                </div>

                {/* Clean Media / Blueprint Frame */}
                <div className="mt-6 border border-border bg-blueprint-grid p-3.5 sm:p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-border/50">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      {mediaSrc
                        ? `RUNTIME // ${project.slug.toUpperCase()}`
                        : `SCHEMATIC // ${project.slug.toUpperCase()}`}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-semibold">
                      {mediaSrc ? "LIVE TELEMETRY" : "BLUEPRINT SPEC"}
                    </span>
                  </div>

                  <ProjectCardMedia
                    slug={project.slug}
                    name={project.name}
                    mediaSrc={mediaSrc}
                  />
                </div>
              </div>

              <div className="mt-6">
                {/* 2x2 Headline Metric Strip */}
                <div className="border border-border grid grid-cols-2">
                  {project.heroMetrics.map((metric, idx) => {
                    const borderRight = idx % 2 === 0 ? "border-r border-border" : "";
                    const borderBottom = idx < 2 ? "border-b border-border" : "";
                    return (
                      <div
                        key={metric.label}
                        className={`p-3.5 sm:p-4 min-w-0 ${borderRight} ${borderBottom}`}
                      >
                        <div className="font-mono text-lg sm:text-xl font-semibold tabular-nums text-ink">
                          {metric.value}
                          {metric.unit ? (
                            <span className="text-xs font-normal text-muted ml-1">
                              {metric.unit}
                            </span>
                          ) : null}
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted mt-1">
                          {metric.label}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 border border-border bg-surface/70 hover:bg-accent hover:text-accent-ink px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors"
                  >
                    <span>OPEN CASE STUDY</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
                  >
                    <span>GITHUB</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Compact Full-Width Archive Row */}
      {archiveProjects.map((item) => (
        <div
          key={item.slug}
          className="border-t border-border bg-surface/35 px-6 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink whitespace-nowrap">
              {item.index} / {item.name.toUpperCase()}
            </span>
            <span className="font-sans text-sm text-muted">{item.summary}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="border border-border bg-bg px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink"
              >
                [{tech}]
              </span>
            ))}
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-border bg-bg hover:bg-surface px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
            >
              <span>GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}
