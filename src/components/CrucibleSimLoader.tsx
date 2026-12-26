"use client";

import React from "react";
import dynamic from "next/dynamic";

function SimulatorSkeleton() {
  return (
    <section
      aria-label="Loading Crucible chaos simulator"
      className="border-b border-border"
    >
      <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          INTERACTIVE LAB {"//"} LEASE_EPOCH FENCING &amp; SIGKILL RECOVERY
        </span>
      </div>
      <div className="min-h-[420px] bg-blueprint-grid p-5 sm:p-8 flex items-center justify-center">
        <div className="border border-border bg-bg px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          Loading DAG state machine…
        </div>
      </div>
    </section>
  );
}

const CrucibleChaosSim = dynamic(
  () => import("./CrucibleChaosSim").then((mod) => mod.CrucibleChaosSim),
  { loading: () => <SimulatorSkeleton /> }
);

export function CrucibleSimLoader() {
  return <CrucibleChaosSim />;
}
