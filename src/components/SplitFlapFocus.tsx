"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const FOCUS_PHRASES: readonly string[] = [
  "DISTRIBUTED SYSTEMS",
  "POSTGRESQL MVCC",
  "C++17 BROKERS",
  "OCI SANDBOXING",
];

const BOARD_SLOTS = 19;
const DRUM_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-/";
const CYCLE_INTERVAL_MS = 4200;

function padPhrase(phrase: string): string[] {
  const normalized = phrase.toUpperCase().slice(0, BOARD_SLOTS);
  return Array.from({ length: BOARD_SLOTS }, (_, index) => normalized[index] ?? " ");
}

function getScratchChar(targetChar: string, stepOffset: number): string {
  const baseCode = targetChar.charCodeAt(0) + stepOffset * 7;
  return DRUM_CHARS[Math.abs(baseCode) % DRUM_CHARS.length];
}

export function SplitFlapFocus() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [phraseIndex, setPhraseIndex] = useState<number>(0);
  const [chars, setChars] = useState<string[]>(() => padPhrase(FOCUS_PHRASES[0]));
  const [flippingMask, setFlippingMask] = useState<boolean[]>(() =>
    Array.from({ length: BOARD_SLOTS }, () => false)
  );
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const clearFlipTimers = () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
      timersRef.current = [];
    };

    if (prefersReducedMotion) {
      clearFlipTimers();
      return;
    }

    const cycleId = window.setInterval(() => {
      setPhraseIndex((prev) => {
        const next = (prev + 1) % FOCUS_PHRASES.length;
        const target = padPhrase(FOCUS_PHRASES[next]);
        const current = padPhrase(FOCUS_PHRASES[prev]);

        clearFlipTimers();

        for (let col = 0; col < BOARD_SLOTS; col++) {
          if (current[col] === target[col]) {
            continue;
          }

          const delay = col * 24;

          const startId = window.setTimeout(() => {
            setFlippingMask((maskPrev) => {
              const copy = [...maskPrev];
              copy[col] = true;
              return copy;
            });
            setChars((charsPrev) => {
              const copy = [...charsPrev];
              copy[col] = getScratchChar(target[col], col + 1);
              return copy;
            });
          }, delay);

          const settleId = window.setTimeout(() => {
            setChars((charsPrev) => {
              const copy = [...charsPrev];
              copy[col] = target[col];
              return copy;
            });
            setFlippingMask((maskPrev) => {
              const copy = [...maskPrev];
              copy[col] = false;
              return copy;
            });
          }, delay + 115);

          timersRef.current.push(startId, settleId);
        }

        return next;
      });
    }, CYCLE_INTERVAL_MS);

    return () => {
      window.clearInterval(cycleId);
      clearFlipTimers();
    };
  }, [prefersReducedMotion]);

  const currentPhrase = FOCUS_PHRASES[phraseIndex];
  const displayIndex = String(phraseIndex + 1).padStart(2, "0");
  const totalIndex = String(FOCUS_PHRASES.length).padStart(2, "0");

  return (
    <div
      data-testid="split-flap-focus"
      aria-label={`Active engineering focus: ${currentPhrase}`}
      aria-live="off"
      className="mt-5 border border-border bg-bg max-w-[540px]"
    >
      {/* Module Micro Header */}
      <div className="border-b border-border bg-surface/60 px-3 py-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-accent shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            ACTIVE FOCUS
          </span>
        </div>
        <span className="font-mono text-[11px] font-semibold tabular-nums tracking-[0.08em] text-accent">
          [{displayIndex}/{totalIndex}]
        </span>
      </div>

      {/* Mechanical Drum Row */}
      <div className="bg-[#0B0C0E] p-2 sm:p-2.5 overflow-hidden">
        {prefersReducedMotion ? (
          <div className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#ECEAE4] py-1">
            {currentPhrase}
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="grid grid-cols-[repeat(19,minmax(0,1fr))] gap-[2px] w-full"
          >
            {chars.map((char, idx) => {
              const isFlipping = flippingMask[idx];
              const isEmpty = char === " ";
              return (
                <div
                  key={idx}
                  className={`relative h-[24px] sm:h-[27px] border flex items-center justify-center overflow-hidden ${
                    isFlipping
                      ? "border-accent/80 bg-[#1B1D22] split-flap-tile-active"
                      : "border-[#2E3138] bg-[#15171B]"
                  }`}
                >
                  {/* Split Drum Center Hinge Hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-[#0B0C0E]/90 z-10"
                  />
                  <span
                    className={`relative z-0 font-mono text-[11px] sm:text-[13px] font-semibold tabular-nums leading-none ${
                      isFlipping
                        ? "text-[#FF5A26]"
                        : isEmpty
                        ? "text-transparent"
                        : "text-[#ECEAE4]"
                    }`}
                  >
                    {isEmpty ? "·" : char}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
