"use client";

import React from "react";
import { useFocusFlash } from "@/lib/useFocusFlash";

export function SystemsHeaderStrip() {
  const flashing = useFocusFlash("systems");

  return (
    <div
      data-testid="systems-header-strip"
      data-focus-flash={flashing ? "true" : "false"}
      className={`border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 ${
        flashing ? "spec-focus-flash" : ""
      }`}
    >
      <h2
        id="selected-systems-heading"
        className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink text-balance"
      >
        SELECTED SYSTEMS &amp; DEPLOYMENTS{" "}
        <span className="whitespace-nowrap">{"//\u00A001–02"}</span>
      </h2>
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
        VERIFIED FLAGSHIP BUILDS + ARCHIVE INDEX
      </span>
    </div>
  );
}
