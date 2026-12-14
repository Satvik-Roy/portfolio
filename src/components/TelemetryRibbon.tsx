"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const TELEMETRY_LINE =
  "C++17 POLL() BROKER · 39.2K OPS/S · 1.93MS P99 · POSTGRESQL 16 MVCC · 847.6 TASKS/S · 1.69S SIGKILL RECOVERY · 64KIB SHA-256 ARTIFACTS · 19MB OCI SANDBOX · 6.61X SPATIALGRID · ";

const TELEMETRY_SEGMENTS = TELEMETRY_LINE.split(" · ").filter(Boolean);

function TelemetrySegmentGroup({ ariaHidden }: { readonly ariaHidden?: boolean }) {
  return (
    <span aria-hidden={ariaHidden} className="inline-flex items-center shrink-0">
      {TELEMETRY_SEGMENTS.map((segment, index) => (
        <span key={index} className="inline-flex items-center shrink-0">
          <span className="whitespace-nowrap">{segment}</span>
          <span className="mx-3 text-accent font-bold" aria-hidden="true">
            ·
          </span>
        </span>
      ))}
    </span>
  );
}

export function TelemetryRibbon() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [paused, setPaused] = useState<boolean>(false);
  const pausedRef = useRef<boolean>(false);
  const directionRef = useRef<number>(-1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 48,
    stiffness: 380,
  });

  const basePercent = useMotionValue(0);
  const x = useTransform(basePercent, (value) => `${value}%`);
  const skewX = useTransform(smoothVelocity, [-2400, 2400], [-3, 3]);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || pausedRef.current) {
      return;
    }

    const clampedDelta = Math.min(delta, 50);
    const velocity = smoothVelocity.get();

    if (velocity > 30) {
      directionRef.current = -1;
    } else if (velocity < -30) {
      directionRef.current = 1;
    }

    const baseRatePerSecond = 1.45;
    const velocityBoost = Math.min(4.2, Math.abs(velocity) / 380);
    const step =
      directionRef.current *
      (baseRatePerSecond + velocityBoost) *
      (clampedDelta / 1000);

    let next = basePercent.get() + step;
    if (next <= -50) {
      next += 50;
    } else if (next > 0) {
      next -= 50;
    }
    basePercent.set(next);
  });

  const handleMouseEnter = () => {
    pausedRef.current = true;
    setPaused(true);
  };

  const handleMouseLeave = () => {
    pausedRef.current = false;
    setPaused(false);
  };

  return (
    <section
      aria-label="Verified benchmark telemetry strip"
      data-testid="telemetry-ribbon"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-full max-w-[1440px] mx-auto h-[40px] border-x border-b border-border bg-surface/70 flex items-center overflow-hidden select-none spec-surface-transition"
    >
      <div className="shrink-0 h-full px-3 sm:px-4 border-r border-border bg-bg flex items-center gap-2 z-10">
        <span
          className={`w-1.5 h-1.5 shrink-0 ${
            paused ? "bg-muted" : "bg-accent"
          }`}
          aria-hidden="true"
        />
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-ink whitespace-nowrap">
          {paused ? "TELEMETRY // PAUSED" : "LIVE TELEMETRY"}
        </span>
      </div>

      <div className="flex-1 min-w-0 overflow-hidden">
        {prefersReducedMotion ? (
          <div className="px-4 font-mono text-[11px] uppercase tracking-[0.11em] text-ink whitespace-nowrap overflow-hidden text-ellipsis">
            <TelemetrySegmentGroup />
          </div>
        ) : (
          <motion.div
            style={{ x, skewX }}
            className="flex w-max items-center font-mono text-[11px] uppercase tracking-[0.11em] text-ink will-change-transform"
          >
            {/* Track Half 1 (2x repeated segments so wrap at -50% spans ultra-wide viewports cleanly) */}
            <div className="flex items-center shrink-0">
              <TelemetrySegmentGroup />
              <TelemetrySegmentGroup ariaHidden />
            </div>
            {/* Track Half 2 (Exact duplicate for seamless -50% wrap) */}
            <div aria-hidden="true" className="flex items-center shrink-0">
              <TelemetrySegmentGroup ariaHidden />
              <TelemetrySegmentGroup ariaHidden />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
