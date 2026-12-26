import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ERR 404 // Route Not Found — Satvik Roy",
  description: "Requested path could not be resolved against static build routes.",
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="w-full max-w-[1440px] mx-auto border-x border-b border-border bg-bg spec-surface-transition"
    >
      {/* Top Diagnostic Status Strip */}
      <div className="border-b border-border bg-surface/60 px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
          <span className="w-2 h-2 bg-accent shrink-0" aria-hidden="true" />
          <span>ERR 404 {"//"} ROUTE_NOT_FOUND</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
          HTTP 404 · STATIC SPEC GUARD
        </span>
      </div>

      {/* Main 12-Col Spec Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {/* Left: Editorial Diagnostic & Recovery Actions */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 min-w-0">
          <div className="space-y-6">
            <div className="inline-flex items-center border border-border bg-accent text-accent-ink px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em]">
              UNMAPPED SPECIFICATION ENDPOINT
            </div>

            <h1
              id="not-found-heading"
              className="font-serif uppercase text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[0.98] tracking-[-0.02em] text-ink"
            >
              ROUTE RESOLUTION FAILED.
            </h1>

            <div className="border border-border bg-surface/50 p-4 sm:p-5 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text font-semibold">
                DIAGNOSTIC READOUT
              </div>
              <p
                data-testid="not-found-diagnostic"
                className="font-mono text-xs sm:text-[13px] leading-[1.6] text-ink"
              >
                Requested path could not be resolved against static build routes
              </p>
            </div>
          </div>

          {/* Sharp Navigation Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/"
              data-testid="not-found-home"
              className="inline-flex items-center justify-center border border-border bg-accent text-accent-ink hover:opacity-90 px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-opacity"
            >
              [ ← RETURN TO INDEX ]
            </Link>

            <Link
              href="/work/crucible"
              data-testid="not-found-crucible"
              className="inline-flex items-center justify-center border border-border bg-bg hover:bg-surface hover:border-accent text-ink hover:text-accent-text px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
            >
              [ 01 {"//"} CRUCIBLE ]
            </Link>

            <Link
              href="/work/swifttrack"
              data-testid="not-found-swifttrack"
              className="inline-flex items-center justify-center border border-border bg-bg hover:bg-surface hover:border-accent text-ink hover:text-accent-text px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
            >
              [ 02 {"//"} SWIFTTRACK ]
            </Link>
          </div>
        </div>

        {/* Right: Blueprint Coordinate Plate & Mounted Route Table */}
        <div className="lg:col-span-5 bg-blueprint-grid p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 min-w-0">
          <div className="border border-border bg-bg p-5 flex items-baseline justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                STATUS CODE
              </div>
              <div className="font-serif text-6xl sm:text-7xl leading-none tracking-[-0.03em] text-ink mt-1 tabular-nums">
                404
              </div>
            </div>
            <div className="text-right font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text">
              NO MATCH
            </div>
          </div>

          <div className="border border-border bg-bg">
            <div className="border-b border-border bg-surface/60 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              MOUNTED APPLICATION ROUTES
            </div>
            <div className="divide-y divide-border font-mono text-xs">
              <Link
                href="/"
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-surface transition-colors text-ink"
              >
                <span>/</span>
                <span className="text-muted text-[11px] uppercase">PORTFOLIO INDEX</span>
              </Link>
              <Link
                href="/work/crucible"
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-surface transition-colors text-ink"
              >
                <span>/work/crucible</span>
                <span className="text-muted text-[11px] uppercase">SYS-01 CASE STUDY</span>
              </Link>
              <Link
                href="/work/swifttrack"
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-surface transition-colors text-ink"
              >
                <span>/work/swifttrack</span>
                <span className="text-muted text-[11px] uppercase">SYS-02 CASE STUDY</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
