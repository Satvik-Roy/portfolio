"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { personal } from "@/data/personal";
import { flagshipProjects, type FlagshipSlug } from "@/data/projects";
import { dispatchFocusSection } from "@/lib/focusEvents";
import type { ProjectMediaMap } from "@/lib/projectMedia";
import { CountUpMetric } from "./CountUpMetric";
import { usePortfolio } from "./PortfolioProvider";
import { SplitFlapFocus } from "./SplitFlapFocus";
import {
  CrucibleSchematicSvg,
  SwiftTrackSchematicSvg,
  type SchematicNodeInfo,
} from "./ProjectSchematics";

interface HeroProps {
  readonly mediaMap?: ProjectMediaMap;
}

export function Hero({ mediaMap }: HeroProps) {
  const [activeSlug, setActiveSlug] = useState<FlagshipSlug>("crucible");
  const [hoveredNode, setHoveredNode] = useState<SchematicNodeInfo | null>(null);
  const [pinnedNode, setPinnedNode] = useState<SchematicNodeInfo | null>(null);
  const { jumpToWorkbench } = usePortfolio();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const activeProject =
    flagshipProjects.find((item) => item.slug === activeSlug) ??
    flagshipProjects[0];

  const activeMediaSrc = mediaMap?.[activeProject.slug] ?? null;
  const displayedNode = hoveredNode ?? pinnedNode;

  const handleProjectSwitch = (slug: FlagshipSlug) => {
    setActiveSlug(slug);
    setHoveredNode(null);
    setPinnedNode(null);
  };

  return (
    <section
      aria-label="Engineering overview and interactive blueprint schematic"
      className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Editorial Headline + Bio + CTAs + 4-Cell Telemetry Strip */}
        <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between min-w-0">
          <div className="p-7 sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border/50">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                SPEC {"//"} 00-OVERVIEW
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-accent font-semibold">
                {personal.status}
              </span>
            </div>

            <h1 className="font-serif font-medium uppercase tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,3.6vw,3.45rem)] text-ink mt-6">
              {personal.heroHeadline}
            </h1>

            <p className="font-sans text-[15px] leading-[1.65] text-muted mt-5 max-w-[56ch]">
              {personal.heroBio}
            </p>

            <SplitFlapFocus />

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/#systems"
                data-testid="hero-explore-systems"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById("systems");
                  if (target) {
                    target.scrollIntoView({
                      behavior: prefersReducedMotion ? "auto" : "smooth",
                      block: "start",
                    });
                  }
                  dispatchFocusSection({ sectionId: "systems" });
                }}
                className="inline-flex items-center gap-2 bg-accent text-accent-ink border border-border px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] hover:brightness-95 transition-all"
              >
                <span>EXPLORE SYSTEMS [02]</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <button
                type="button"
                data-testid="hero-benchmark-ledger"
                onClick={() => jumpToWorkbench("benchmarks")}
                className="inline-flex items-center gap-2 border border-border bg-bg hover:bg-surface text-ink px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] spec-surface-transition cursor-pointer"
              >
                <span>BENCHMARK LEDGER</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom 4-Cell Bordered Telemetry Strip */}
          <div className="border-t border-border grid grid-cols-2 sm:grid-cols-4">
            <div className="border-r border-b sm:border-b-0 border-border p-4 sm:p-5 min-w-0">
              <div className="font-mono text-xl sm:text-2xl font-semibold tabular-nums tracking-tight text-ink">
                <CountUpMetric target={39.2} decimals={1} suffix="k" />
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-muted mt-1 leading-[1.35]">
                C++ Broker Ops/s
              </div>
            </div>

            <div className="sm:border-r border-b sm:border-b-0 border-border p-4 sm:p-5 min-w-0">
              <div className="font-mono text-xl sm:text-2xl font-semibold tabular-nums tracking-tight text-ink">
                <CountUpMetric target={1.69} decimals={2} suffix="s" />
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-muted mt-1 leading-[1.35]">
                SIGKILL Chaos Recovery
              </div>
            </div>

            <div className="border-r border-border p-4 sm:p-5 min-w-0">
              <div className="font-mono text-xl sm:text-2xl font-semibold tabular-nums tracking-tight text-ink">
                <CountUpMetric target={847} suffix="/s" />
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-muted mt-1 leading-[1.35]">
                Postgres DAG Dispatch
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-surface/60 min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-semibold">
                SPECIALIZATION:
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-ink mt-1.5 leading-[1.45]">
                {personal.specializationStrip}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Technical Blueprint Stage */}
        <div className="lg:col-span-6 bg-blueprint-grid relative flex flex-col justify-between min-w-0">
          {/* Top Blueprint Spec Bar */}
          <div className="border-b border-border bg-bg/95 px-5 py-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink font-medium">
              {activeProject.blueprintTitle}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] border border-accent px-2.5 py-0.5 text-accent font-semibold">
              {activeProject.verificationTag}
            </span>
          </div>

          {/* Interactive SVG Diagram Canvas + Corner Registration Marks + Inset Preview */}
          <div className="relative flex-1 p-5 sm:p-7 flex flex-col justify-between gap-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-2 font-mono text-xs text-muted/70 leading-none"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-2 font-mono text-xs text-muted/70 leading-none"
            >
              +
            </span>

            <div className="w-full pt-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.slug}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  {activeProject.slug === "crucible" ? (
                    <CrucibleSchematicSvg
                      reducedMotion={prefersReducedMotion}
                      activeNodeId={displayedNode?.id ?? null}
                      onNodeHover={setHoveredNode}
                      onNodeSelect={(node) =>
                        setPinnedNode((prev) => (prev?.id === node?.id ? null : node))
                      }
                    />
                  ) : (
                    <SwiftTrackSchematicSvg
                      reducedMotion={prefersReducedMotion}
                      activeNodeId={displayedNode?.id ?? null}
                      onNodeHover={setHoveredNode}
                      onNodeSelect={(node) =>
                        setPinnedNode((prev) => (prev?.id === node?.id ? null : node))
                      }
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom-Left Inset Preview Box */}
            <div className="max-w-md border border-border bg-bg p-4 spec-surface-transition">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-block w-2 h-2 bg-accent shrink-0" aria-hidden="true" />
                  <span
                    data-testid="hero-inset-heading"
                    className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-semibold truncate"
                  >
                    {displayedNode
                      ? `NODE ${displayedNode.code} // ${displayedNode.title}`
                      : activeProject.insetLabel}
                  </span>
                </div>
                {pinnedNode ? (
                  <button
                    type="button"
                    onClick={() => setPinnedNode(null)}
                    className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted hover:text-accent cursor-pointer shrink-0"
                  >
                    [RESET]
                  </button>
                ) : (
                  <span className="font-mono text-[11px] text-muted shrink-0">
                    [{activeProject.index}]
                  </span>
                )}
              </div>

              {activeMediaSrc && (
                <div className="mt-3 border border-border bg-surface/50 p-1.5">
                  <Image
                    src={activeMediaSrc}
                    alt={`${activeProject.name} live runtime telemetry preview`}
                    width={1200}
                    height={675}
                    unoptimized
                    data-testid={`hero-inset-media-${activeProject.slug}`}
                    className="w-full h-32 object-cover object-top block"
                  />
                </div>
              )}

              <p
                data-testid="hero-inset-summary"
                className="font-sans text-sm leading-[1.55] text-ink mt-2.5"
              >
                {displayedNode ? displayedNode.role : activeProject.insetSummary}
              </p>

              <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                  {displayedNode
                    ? `${displayedNode.subtitle} · HOVER/CLICK NODES`
                    : "HOVER/CLICK NODES TO INSPECT"}
                </span>
                <Link
                  href={`/work/${activeProject.slug}`}
                  className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-ink hover:text-accent transition-colors whitespace-nowrap"
                >
                  OPEN SPEC →
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Blueprint Switcher Tab Bar */}
          <div
            role="tablist"
            aria-label="Blueprint architecture schematic selector"
            className="border-t border-border bg-bg grid grid-cols-2 divide-x divide-border"
          >
            {flagshipProjects.map((project) => {
              const isSelected = project.slug === activeProject.slug;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`hero-switch-${project.slug}`}
                  onClick={() => handleProjectSwitch(project.slug)}
                  className={`relative px-4 py-3.5 text-left font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-surface text-ink font-semibold"
                      : "bg-bg text-muted hover:text-ink hover:bg-surface/40"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-blueprint-indicator"
                      className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  <span className="block">
                    [{project.index} {"//"} {project.name.toUpperCase()}]
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
