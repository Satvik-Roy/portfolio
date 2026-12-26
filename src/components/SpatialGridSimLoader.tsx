"use client";

import React from "react";
import dynamic from "next/dynamic";

function SimulatorSkeleton() {
  return (
    <section
      aria-label="Loading SpatialGrid simulator"
      className="border-b border-border"
    >
      <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          INTERACTIVE LAB {"//"} 9x9 SPATIALGRID VS LINEAR SCAN
        </span>
      </div>
      <div className="min-h-[560px] bg-blueprint-grid p-5 sm:p-8 flex items-center justify-center">
        <div className="border border-border bg-bg px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          Loading SpatialGrid probe…
        </div>
      </div>
    </section>
  );
}

const SpatialGridSim = dynamic(
  () => import("./SpatialGridSim").then((mod) => mod.SpatialGridSim),
  { loading: () => <SimulatorSkeleton /> }
);

export function SpatialGridSimLoader() {
  return <SpatialGridSim />;
}
