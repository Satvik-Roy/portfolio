"use client";

import React, { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CountUpMetricProps {
  readonly target: number;
  readonly decimals?: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly durationMs?: number;
  readonly className?: string;
}

function formatNumber(value: number, decimals: number): string {
  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
}

export function CountUpMetric({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationMs = 600,
  className,
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef<boolean>(false);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = Boolean(useReducedMotion());

  const finalLabel = `${prefix}${formatNumber(target, decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || prefersReducedMotion || hasAnimatedRef.current) {
      return;
    }

    hasAnimatedRef.current = true;
    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out for crisp deceleration onto exact target
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = target * eased;
      el.textContent = `${prefix}${formatNumber(currentValue, decimals)}${suffix}`;

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        el.textContent = finalLabel;
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      el.textContent = finalLabel;
    };
  }, [inView, prefersReducedMotion, target, decimals, prefix, suffix, durationMs, finalLabel]);

  return (
    <span ref={ref} className={className}>
      {finalLabel}
    </span>
  );
}
