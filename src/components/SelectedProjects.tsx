import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  archiveProjects,
  flagshipProjects,
  type FlagshipProject,
} from "@/data/projects";

function MiniArchitecturePreview({ project }: { project: FlagshipProject }) {
  return (
    <div className="border border-border bg-blueprint-grid p-3.5">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-border/50">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
          TOPOLOGY // {project.slug.toUpperCase()}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent font-semibold">
          4 STAGES
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3">
        {project.blueprintNodes.map((node, index) => (
          <div
            key={node.id}
            className="relative border border-border bg-bg p-2.5 flex flex-col justify-between min-w-0"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-accent font-semibold">
                {node.code}
              </span>
              {index < project.blueprintNodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-muted"
                >
                  →
                </span>
              )}
            </div>
            <div className="font-mono text-[10px] font-semibold uppercase text-ink mt-1 truncate">
              {node.title}
            </div>
            <div className="font-sans text-[10px] leading-[1.35] text-muted mt-0.5">
              {node.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SelectedProjects() {
  return (
    <section
      id="systems"
      aria-labelledby="selected-systems-heading"
      className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition scroll-mt-4"
    >
      {/* Section Header */}
      <div className="border-b border-border bg-surface/60 px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="selected-systems-heading"
          className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink"
        >
          SELECTED SYSTEMS &amp; DEPLOYMENTS // 01–02
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
          VERIFIED FLAGSHIP BUILDS + ARCHIVE INDEX
        </span>
      </div>

      {/* 2-Column Side-by-Side Flagship Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {flagshipProjects.map((project) => (
          <article
            key={project.slug}
            className="p-6 sm:p-8 flex flex-col justify-between min-w-0"
          >
            <div>
              {/* Top Spec Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {project.codename}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] border border-border px-2 py-0.5 bg-surface/70 text-ink">
                  {project.verificationTag}
                </span>
              </div>

              {/* Title + Tagline */}
              <h3 className="font-serif text-2xl sm:text-[30px] font-medium uppercase tracking-[-0.015em] leading-[1.08] text-ink mt-4">
                {project.name}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent font-semibold mt-1.5">
                {project.tagline}
              </p>

              <p className="font-sans text-sm leading-[1.6] text-muted mt-3">
                {project.summary}
              </p>

              {/* Sharp Signal Orange [STACK] Tags */}
              <div className="flex flex-wrap gap-1.5 mt-4" aria-label={`${project.name} technology stack`}>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block bg-accent text-accent-ink border border-border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em]"
                  >
                    [{tech}]
                  </span>
                ))}
              </div>

              {/* Mini Architectural Schematic Preview */}
              <div className="mt-5">
                <MiniArchitecturePreview project={project} />
              </div>

              {/* Verified Benchmark Highlights Grid */}
              <div className="mt-5 border border-border grid grid-cols-2">
                {project.heroMetrics.map((metric, idx) => {
                  const borderRight = idx % 2 === 0 ? "border-r border-border" : "";
                  const borderBottom = idx < 2 ? "border-b border-border" : "";
                  return (
                    <div
                      key={metric.label}
                      className={`p-3 min-w-0 ${borderRight} ${borderBottom}`}
                    >
                      <div className="font-mono text-base sm:text-lg font-semibold tabular-nums text-ink">
                        {metric.value}
                        {metric.unit ? (
                          <span className="text-xs font-normal text-muted ml-1">
                            {metric.unit}
                          </span>
                        ) : null}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 border border-border bg-surface/70 hover:bg-accent hover:text-accent-ink px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors"
              >
                <span>OPEN CASE STUDY</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Compact Full-Width Archive Row */}
      {archiveProjects.map((item) => (
        <div
          key={item.slug}
          className="border-t border-border bg-surface/35 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink whitespace-nowrap">
              {item.index} / {item.name.toUpperCase()}
            </span>
            <span className="font-sans text-xs text-muted">
              {item.summary}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="border border-border bg-bg px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink"
              >
                [{tech}]
              </span>
            ))}
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-border bg-bg hover:bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
            >
              <span>GITHUB</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}
