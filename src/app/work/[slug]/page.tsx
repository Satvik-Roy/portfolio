import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { flagshipProjects, getFlagshipBySlug } from "@/data/projects";

export function generateStaticParams(): Array<{ slug: string }> {
  return flagshipProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getFlagshipBySlug(slug);

  if (!project) {
    return {
      title: "Specification Not Found — Satvik Roy",
    };
  }

  return {
    title: `${project.name} — Case Study Spec | Satvik Roy`,
    description: project.summary,
  };
}

export default async function CaseStudyPlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getFlagshipBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-border bg-surface/60 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>RETURN TO OVERVIEW</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] border border-border px-2 py-0.5 bg-bg text-ink">
            {project.codename}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] bg-accent text-accent-ink px-2 py-0.5 font-semibold">
            {project.verificationTag}
          </span>
        </div>
      </div>

      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border border-b border-border">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent font-semibold">
            CASE STUDY SPECIFICATION // PHASE 1 STUB ROUTE
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium uppercase tracking-[-0.02em] leading-[1.02] text-ink mt-4">
            {project.name}
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted mt-2">
            {project.tagline}
          </p>
          <p className="font-sans text-[15px] leading-[1.65] text-muted mt-5 max-w-[60ch]">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="bg-accent text-accent-ink border border-border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em]"
              >
                [{tech}]
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-accent-ink border border-border px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:brightness-95 transition-all"
            >
              <span>VIEW SOURCE ON GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <Link
              href="/#dossier"
              className="inline-flex items-center gap-2 border border-border bg-bg hover:bg-surface px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-ink transition-colors"
            >
              <span>WORKBENCH LEDGER</span>
            </Link>
          </div>
        </div>

        {/* Measured Metrics Column */}
        <div className="lg:col-span-5 bg-blueprint-grid p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink font-semibold pb-3 border-b border-border">
              VERIFIED TELEMETRY SUMMARY
            </div>
            <div className="grid grid-cols-2 border border-border bg-bg mt-4">
              {project.heroMetrics.map((metric, idx) => {
                const borderRight = idx % 2 === 0 ? "border-r border-border" : "";
                const borderBottom = idx < 2 ? "border-b border-border" : "";
                return (
                  <div
                    key={metric.label}
                    className={`p-3.5 min-w-0 ${borderRight} ${borderBottom}`}
                  >
                    <div className="font-mono text-xl font-semibold tabular-nums text-ink">
                      {metric.value}
                      {metric.unit ? (
                        <span className="text-xs font-normal text-muted ml-1">
                          {metric.unit}
                        </span>
                      ) : null}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted mt-1">
                      {metric.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border border-border bg-bg p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent font-semibold">
              PHASE 2 EXPANSION SCHEDULED
            </div>
            <p className="font-sans text-xs leading-[1.55] text-muted mt-1.5">
              Full interactive architecture breakdown, failure-mode postmortem, and
              benchmark trace walkthrough will populate this static route in Phase 2.
            </p>
            <ul className="mt-3 space-y-1.5 font-mono text-[10px] uppercase tracking-[0.05em] text-ink">
              {project.phase2PreviewTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-2">
                  <span className="text-accent">▸</span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Full Measured Spec Table */}
      <div className="p-6 sm:p-8">
        <div className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink pb-3 border-b border-border">
          VERIFIED BENCHMARK MATRIX // {project.name.toUpperCase()}
        </div>
        <div className="divide-y divide-border/60">
          {project.benchmarks.map((row) => (
            <div
              key={row.id}
              className="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
            >
              <div className="md:col-span-3 font-mono text-xs font-semibold text-ink">
                {row.subsystem}
              </div>
              <div className="md:col-span-3 font-sans text-xs text-muted">
                {row.metric}
              </div>
              <div className="md:col-span-2 font-mono text-xs font-semibold tabular-nums text-accent">
                {row.measured}
              </div>
              <div className="md:col-span-4 font-sans text-xs text-ink">
                {row.invariant}
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
