"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { personal } from "@/data/personal";
import { flagshipProjects, type FlagshipSlug } from "@/data/projects";
import { usePortfolio } from "./PortfolioProvider";

function CrucibleSchematicSvg({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 560 214"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Crucible distributed DAG scheduler and Docker sandbox architecture schematic"
    >
      {/* Orthogonal bus lines */}
      <g stroke="var(--border)" strokeWidth="1.25" fill="none">
        <path d="M 122 68 L 195 68" />
        <path d="M 345 68 L 418 68" />
        <path d="M 480 102 L 480 162 L 352 162" />
        <path d="M 205 162 L 138 162" />
        <path d="M 270 102 L 270 132" strokeDasharray="3 3" />
      </g>

      {/* Chaos recovery feedback path */}
      <path
        d="M 270 36 L 270 18 L 480 18 L 480 34"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="4 3"
        fill="none"
      />

      {/* Animated telemetry packet pulses */}
      {!reducedMotion && (
        <>
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 122, cy: 68 }}
            animate={{ cx: [122, 195] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 345, cy: 68 }}
            animate={{ cx: [345, 418] }}
            transition={{ duration: 1.4, delay: 0.3, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 480, cy: 102 }}
            animate={{ cx: [480, 480, 352], cy: [102, 162, 162] }}
            transition={{ duration: 2.1, delay: 0.6, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 205, cy: 162 }}
            animate={{ cx: [205, 138] }}
            transition={{ duration: 1.3, delay: 0.9, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}

      {/* Node 1: DAG Planner */}
      <g transform="translate(20, 36)">
        <rect
          width="102"
          height="64"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N01 // PLANNER
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          DAG ENGINE
        </text>
        <text
          x="10"
          y="53"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          GO 1.26 CORE
        </text>
      </g>

      {/* Node 2: PG16 MVCC Lease */}
      <g transform="translate(195, 36)">
        <rect
          width="150"
          height="66"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N02 // POSTGRES 16
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          MVCC LEASE QUEUE
        </text>
        <text
          x="10"
          y="54"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          EPOCH FENCED DISPATCH
        </text>
      </g>

      {/* Node 3: Docker SDK Sandbox */}
      <g transform="translate(418, 36)">
        <rect
          width="122"
          height="66"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N03 // SANDBOX
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          DOCKER SDK
        </text>
        <text
          x="10"
          y="54"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          19MB MINIMAL IMAGE
        </text>
      </g>

      {/* Node 4: Artifact Handoff */}
      <g transform="translate(205, 132)">
        <rect
          width="147"
          height="60"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="19"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N04 // VERIFICATION
        </text>
        <text
          x="10"
          y="37"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          SHA-256 HANDOFF
        </text>
        <text
          x="10"
          y="51"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          64KiB EPOCH GUARD
        </text>
      </g>

      {/* Node 5: SSE Stream */}
      <g transform="translate(20, 132)">
        <rect
          width="118"
          height="60"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="19"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N05 // STREAM
        </text>
        <text
          x="10"
          y="37"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          SSE TELEMETRY
        </text>
        <text
          x="10"
          y="51"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          LIVE DAG EVENTS
        </text>
      </g>

      {/* Signal Orange [CALLOUT] Tags */}
      <g transform="translate(300, 6)">
        <rect width="148" height="20" fill="var(--accent)" />
        <text
          x="74"
          y="13.5"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [1.69S SIGKILL RECOVERY]
        </text>
      </g>

      <g transform="translate(195, 108)">
        <rect width="144" height="19" fill="var(--accent)" />
        <text
          x="72"
          y="13"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [847.6 TASKS/S DISPATCH]
        </text>
      </g>

      {/* Leader line from N04 verification node to SHA-256 callout */}
      <path
        d="M 352 184 L 390 184"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="3 2"
        fill="none"
      />

      <g transform="translate(390, 174)">
        <rect width="150" height="20" fill="var(--accent)" />
        <text
          x="75"
          y="13.5"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [SHA-256 64KiB FENCED]
        </text>
      </g>
    </svg>
  );
}

function SwiftTrackSchematicSvg({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 560 214"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="SwiftTrack C++17 poll WAL broker and geospatial clustering schematic"
    >
      {/* Orthogonal bus lines */}
      <g stroke="var(--border)" strokeWidth="1.25" fill="none">
        <path d="M 116 68 L 176 68" />
        <path d="M 252 102 L 252 142" />
        <path d="M 328 68 L 404 68" />
        <path d="M 472 102 L 472 136" />
        <path d="M 404 168 L 352 168" />
      </g>

      {/* Highlighted spatial bypass path */}
      <path
        d="M 252 36 L 252 18 L 472 18 L 472 34"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="4 3"
        fill="none"
      />

      {!reducedMotion && (
        <>
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 116, cy: 68 }}
            animate={{ cx: [116, 176] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 328, cy: 68 }}
            animate={{ cx: [328, 404] }}
            transition={{ duration: 1.2, delay: 0.25, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 472, cy: 102 }}
            animate={{ cy: [102, 136] }}
            transition={{ duration: 1.0, delay: 0.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 404, cy: 168 }}
            animate={{ cx: [404, 352] }}
            transition={{ duration: 1.15, delay: 0.7, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}

      {/* Node 1: Telemetry Probes */}
      <g transform="translate(20, 36)">
        <rect
          width="96"
          height="64"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N01 // INGEST
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          FLEET STREAM
        </text>
        <text
          x="10"
          y="53"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          URBAN PROBES
        </text>
      </g>

      {/* Node 2: C++17 Poll Broker */}
      <g transform="translate(176, 36)">
        <rect
          width="152"
          height="66"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N02 // C++17 CORE
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          POLL() BROKER
        </text>
        <text
          x="10"
          y="54"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          8.96MB PEAK RSS
        </text>
      </g>

      {/* Node 3: WAL Persistence */}
      <g transform="translate(176, 142)">
        <rect
          width="176"
          height="56"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="18"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N03 // DURABILITY + RELAY
        </text>
        <text
          x="10"
          y="36"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          WAL LOG · LEAFLET UI
        </text>
        <text
          x="10"
          y="49"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          NODE.JS LIVE TELEMETRY
        </text>
      </g>

      {/* Node 4: SpatialGrid */}
      <g transform="translate(404, 36)">
        <rect
          width="136"
          height="66"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N04 // INDEXING
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          SPATIALGRID
        </text>
        <text
          x="10"
          y="54"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          6.61X ACCELERATION
        </text>
      </g>

      {/* Node 5: Python asyncio DBSCAN */}
      <g transform="translate(404, 136)">
        <rect
          width="136"
          height="62"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="19"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N05 // ASYNCIO
        </text>
        <text
          x="10"
          y="37"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          DBSCAN ENGINE
        </text>
        <text
          x="10"
          y="51"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          EPS=0.012 HOTSPOTS
        </text>
      </g>

      {/* Signal Orange [CALLOUT] Tags */}
      <g transform="translate(292, 6)">
        <rect width="142" height="20" fill="var(--accent)" />
        <text
          x="71"
          y="13.5"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [39.2K OPS/S BROKER]
        </text>
      </g>

      <g transform="translate(176, 111)">
        <rect width="142" height="19" fill="var(--accent)" />
        <text
          x="71"
          y="13"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [1.93MS P99 LATENCY]
        </text>
      </g>

      {/* Leader line from SpatialGrid bypass / WAL node to callout */}
      <path
        d="M 156 156 L 176 156"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="3 2"
        fill="none"
      />

      <g transform="translate(20, 146)">
        <rect width="136" height="20" fill="var(--accent)" />
        <text
          x="68"
          y="13.5"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [6.61X SPATIALGRID]
        </text>
      </g>
    </svg>
  );
}

export function Hero() {
  const [activeSlug, setActiveSlug] = useState<FlagshipSlug>("crucible");
  const { jumpToWorkbench } = usePortfolio();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const activeProject =
    flagshipProjects.find((item) => item.slug === activeSlug) ??
    flagshipProjects[0];

  return (
    <section
      aria-label="Engineering overview and interactive blueprint schematic"
      className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Editorial Headline + Bio + CTAs + 4-Cell Telemetry Strip */}
        <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between min-w-0">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border/50">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                SPEC {"//"} 00-OVERVIEW
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-accent font-semibold">
                {personal.status}
              </span>
            </div>

            <h1 className="font-serif font-medium uppercase tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,3.6vw,3.45rem)] text-ink mt-6">
              {personal.heroHeadline}
            </h1>

            <p className="font-sans text-[15px] leading-[1.62] text-muted mt-5 max-w-[56ch]">
              {personal.heroBio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#systems"
                className="inline-flex items-center gap-2 bg-accent text-accent-ink border border-border px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] hover:brightness-95 transition-all"
              >
                <span>EXPLORE SYSTEMS [02]</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <button
                type="button"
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
            <div className="border-r border-b sm:border-b-0 border-border p-4 min-w-0">
              <div className="font-mono text-xl sm:text-2xl font-semibold tabular-nums tracking-tight text-ink">
                39.2k
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted mt-1 leading-[1.35]">
                C++ Broker Ops/s
              </div>
            </div>

            <div className="sm:border-r border-b sm:border-b-0 border-border p-4 min-w-0">
              <div className="font-mono text-xl sm:text-2xl font-semibold tabular-nums tracking-tight text-ink">
                1.69s
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted mt-1 leading-[1.35]">
                SIGKILL Chaos Recovery
              </div>
            </div>

            <div className="border-r border-border p-4 min-w-0">
              <div className="font-mono text-xl sm:text-2xl font-semibold tabular-nums tracking-tight text-ink">
                847/s
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted mt-1 leading-[1.35]">
                Postgres DAG Dispatch
              </div>
            </div>

            <div className="p-4 bg-surface/60 min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent font-semibold">
                SPECIALIZATION:
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink mt-1.5 leading-[1.45]">
                {personal.specializationStrip}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Technical Blueprint Stage */}
        <div className="lg:col-span-6 bg-blueprint-grid relative flex flex-col justify-between min-w-0">
          {/* Top Blueprint Spec Bar */}
          <div className="border-b border-border bg-bg/95 px-5 py-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink font-medium">
              {activeProject.blueprintTitle}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] border border-accent px-2 py-0.5 text-accent font-semibold">
              {activeProject.verificationTag}
            </span>
          </div>

          {/* Interactive SVG Diagram Canvas + Corner Registration Marks + Inset Preview */}
          <div className="relative flex-1 p-4 sm:p-6 flex flex-col justify-between gap-4">
            {/* Drafting Corner Crosshairs */}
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
                    <CrucibleSchematicSvg reducedMotion={prefersReducedMotion} />
                  ) : (
                    <SwiftTrackSchematicSvg reducedMotion={prefersReducedMotion} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom-Left Inset Preview Box */}
            <div className="max-w-md border border-border bg-bg p-3.5 spec-surface-transition">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-accent shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent font-semibold">
                    {activeProject.insetLabel}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-muted">
                  [{activeProject.index}]
                </span>
              </div>
              <p className="font-sans text-xs leading-[1.5] text-ink mt-1.5">
                {activeProject.insetSummary}
              </p>
              <div className="mt-2.5 pt-2 border-t border-border/60 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                  {activeProject.stack.join(" · ")}
                </span>
                <Link
                  href={`/work/${activeProject.slug}`}
                  className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold text-ink hover:text-accent transition-colors whitespace-nowrap"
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
                  onClick={() => setActiveSlug(project.slug)}
                  className={`relative px-4 py-3 text-left font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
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
