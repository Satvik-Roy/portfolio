"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type DensityOption = 50 | 500 | 2500;

interface GridCoord {
  readonly col: number;
  readonly row: number;
}

interface SampleDot {
  readonly id: number;
  readonly col: number;
  readonly row: number;
  readonly x: number;
  readonly y: number;
}

interface GeneratedGridDataset {
  readonly totalOrders: DensityOption;
  readonly cellCounts: number[][];
  readonly sampleDots: readonly SampleDot[];
}

const GRID_DIM = 9;
const CELL_PX = 40;
const SVG_SIZE = GRID_DIM * CELL_PX; // 360x360 crisp 1:1 viewBox

const SWEEP_PATH: readonly GridCoord[] = [
  { col: 4, row: 4 },
  { col: 5, row: 4 },
  { col: 5, row: 5 },
  { col: 4, row: 5 },
  { col: 3, row: 5 },
  { col: 3, row: 4 },
  { col: 3, row: 3 },
  { col: 4, row: 3 },
  { col: 5, row: 3 },
  { col: 6, row: 3 },
  { col: 6, row: 4 },
  { col: 6, row: 5 },
  { col: 5, row: 6 },
  { col: 4, row: 6 },
  { col: 3, row: 6 },
  { col: 2, row: 5 },
  { col: 2, row: 4 },
  { col: 2, row: 3 },
  { col: 3, row: 2 },
  { col: 4, row: 2 },
  { col: 5, row: 2 },
];

const DENSITY_OPTIONS: readonly {
  readonly count: DensityOption;
  readonly label: string;
  readonly speedup: string;
}[] = [
  { count: 50, label: "N=50", speedup: "2.72x" },
  { count: 500, label: "N=500", speedup: "5.73x" },
  { count: 2500, label: "N=2,500", speedup: "6.61x" },
];

// Deterministic Mulberry32 PRNG so SSR and client render identical urban hotspots
function createMulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildDataset(totalOrders: DensityOption): GeneratedGridDataset {
  const rand = createMulberry32(0x5f3759df + totalOrders);
  const cellCounts = Array.from({ length: GRID_DIM }, () =>
    Array.from({ length: GRID_DIM }, () => 0)
  );
  const allDots: SampleDot[] = [];

  // Urban centers within clamped [-0.045, +0.045] 5km bounding box (0.01 deg per cell)
  const centers: readonly { cx: number; cy: number; spread: number }[] = [
    { cx: 0.5, cy: 0.48, spread: 0.22 },
    { cx: 0.28, cy: 0.3, spread: 0.14 },
    { cx: 0.72, cy: 0.66, spread: 0.16 },
  ];

  const maxRenderedDots = totalOrders === 50 ? 50 : totalOrders === 500 ? 220 : 320;
  const sampleStride = Math.max(1, Math.floor(totalOrders / maxRenderedDots));

  for (let i = 0; i < totalOrders; i++) {
    const pick = rand();
    let nx: number;
    let ny: number;

    if (pick < 0.72) {
      const hub = centers[i % centers.length];
      // Approximate Gaussian cluster using Box-Muller pair
      const u1 = Math.max(1e-6, rand());
      const u2 = rand();
      const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
      const z1 = Math.sqrt(-2.0 * Math.log(u1)) * Math.sin(2.0 * Math.PI * u2);
      nx = Math.min(0.995, Math.max(0.005, hub.cx + z0 * hub.spread));
      ny = Math.min(0.995, Math.max(0.005, hub.cy + z1 * hub.spread));
    } else {
      nx = 0.01 + rand() * 0.98;
      ny = 0.01 + rand() * 0.98;
    }

    const col = Math.min(GRID_DIM - 1, Math.max(0, Math.floor(nx * GRID_DIM)));
    const row = Math.min(GRID_DIM - 1, Math.max(0, Math.floor(ny * GRID_DIM)));
    cellCounts[row][col] += 1;

    if (i % sampleStride === 0 && allDots.length < maxRenderedDots) {
      allDots.push({
        id: i,
        col,
        row,
        x: Number((nx * SVG_SIZE).toFixed(1)),
        y: Number((ny * SVG_SIZE).toFixed(1)),
      });
    }
  }

  return {
    totalOrders,
    cellCounts,
    sampleDots: allDots,
  };
}

export function SpatialGridSim() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [density, setDensity] = useState<DensityOption>(500);
  const [userInteracted, setUserInteracted] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [sweepIndex, setSweepIndex] = useState<number>(0);
  const [manualCell, setManualCell] = useState<GridCoord>({ col: 4, row: 4 });
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const cellRefs = useRef<Map<string, SVGRectElement>>(new Map());

  const isAutoSweeping = !userInteracted && !isPaused && !prefersReducedMotion;
  const activeCell = isAutoSweeping ? SWEEP_PATH[sweepIndex] : manualCell;

  useEffect(() => {
    if (!isAutoSweeping) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setSweepIndex((prev) => (prev + 1) % SWEEP_PATH.length);
    }, 1200);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isAutoSweeping]);

  const handleUserProbe = (coord: GridCoord) => {
    setUserInteracted(true);
    setIsPaused(true);
    setManualCell(coord);
  };

  const handleToggleSweep = () => {
    if (prefersReducedMotion) {
      return;
    }
    if (isAutoSweeping) {
      setManualCell(activeCell);
      setIsPaused(true);
    } else {
      setUserInteracted(false);
      setIsPaused(false);
    }
  };

  const handleCellKeyDown = (
    event: React.KeyboardEvent<SVGRectElement>,
    col: number,
    row: number
  ) => {
    let nextCol = col;
    let nextRow = row;

    switch (event.key) {
      case "ArrowRight":
        nextCol = Math.min(GRID_DIM - 1, col + 1);
        break;
      case "ArrowLeft":
        nextCol = Math.max(0, col - 1);
        break;
      case "ArrowDown":
        nextRow = Math.min(GRID_DIM - 1, row + 1);
        break;
      case "ArrowUp":
        nextRow = Math.max(0, row - 1);
        break;
      case "Home":
        nextCol = 0;
        break;
      case "End":
        nextCol = GRID_DIM - 1;
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        handleUserProbe({ col, row });
        return;
      default:
        return;
    }

    event.preventDefault();
    handleUserProbe({ col: nextCol, row: nextRow });
    const nextEl = cellRefs.current.get(`${nextCol}-${nextRow}`);
    nextEl?.focus();
  };

  const dataset = useMemo(() => buildDataset(density), [density]);
  const densityMeta =
    DENSITY_OPTIONS.find((item) => item.count === density) ?? DENSITY_OPTIONS[1];

  const isInWindow = (col: number, row: number): boolean =>
    Math.abs(col - activeCell.col) <= 1 && Math.abs(row - activeCell.row) <= 1;

  const { windowOrdersCount, neighborCellsCount } = useMemo(() => {
    let orders = 0;
    let cells = 0;
    for (let r = Math.max(0, activeCell.row - 1); r <= Math.min(GRID_DIM - 1, activeCell.row + 1); r++) {
      for (let c = Math.max(0, activeCell.col - 1); c <= Math.min(GRID_DIM - 1, activeCell.col + 1); c++) {
        orders += dataset.cellCounts[r][c];
        cells += 1;
      }
    }
    return { windowOrdersCount: orders, neighborCellsCount: cells };
  }, [activeCell, dataset]);

  const windowPercent = ((windowOrdersCount / density) * 100).toFixed(1);
  const cellCoveragePercent = ((neighborCellsCount / (GRID_DIM * GRID_DIM)) * 100).toFixed(1);

  return (
    <section
      aria-labelledby="spatial-grid-lab-heading"
      className="border-b border-border"
    >
      {/* Header Strip */}
      <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="spatial-grid-lab-heading"
          className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink text-balance"
        >
          INTERACTIVE LAB {"//"} 9x9 SPATIALGRID VS LINEAR SCAN
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text font-semibold">
          MAX_DELTA = 0.045° · 0.01° CELL PARTITIONING
        </span>
      </div>

      {/* Density Selector Bar */}
      <div className="border-b border-border bg-bg px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted mr-1">
            FLEET DENSITY:
          </span>
          {DENSITY_OPTIONS.map((option) => {
            const isSelected = option.count === density;
            return (
              <button
                key={option.count}
                type="button"
                data-testid={`spatial-density-${option.count}`}
                aria-pressed={isSelected}
                onClick={() => setDensity(option.count)}
                className={`border px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  isSelected
                    ? "border-border bg-accent text-accent-ink"
                    : "border-border bg-bg hover:bg-surface text-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-testid="spatial-sweep-toggle"
            aria-pressed={!isAutoSweeping}
            disabled={prefersReducedMotion}
            onClick={handleToggleSweep}
            className={`min-h-[28px] inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
              prefersReducedMotion
                ? "border-border text-muted bg-surface/60 opacity-60 cursor-not-allowed"
                : isAutoSweeping
                  ? "border-accent text-accent-text bg-bg hover:bg-surface cursor-pointer"
                  : "border-border text-ink bg-surface hover:border-accent cursor-pointer"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 ${
                isAutoSweeping ? "bg-accent" : "bg-muted"
              }`}
              aria-hidden="true"
            />
            <span>{isAutoSweeping ? "PAUSE SWEEP" : "AUTO-PROBE"}</span>
          </button>
          <span
            data-testid="spatial-probe-mode"
            className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted"
          >
            {isAutoSweeping ? "AUTO-PROBE" : "MANUAL"} · ARROWS / HOME / END TO PROBE
          </span>
        </div>
      </div>

      {/* 9x9 Drafting Grid Canvas */}
      <div className="bg-blueprint-grid p-5 sm:p-8">
        <div className="max-w-[760px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 border border-border bg-bg p-4">
            <svg
              viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
              className="w-full max-w-[360px] h-auto block mx-auto select-none"
              role="img"
              aria-label="Interactive 9 by 9 SpatialGrid urban bounding box with 3 by 3 neighborhood probe"
            >
              {/* 81 Grid Cells (roving tabIndex: only active cell is tabbable) */}
              {Array.from({ length: GRID_DIM }, (_, row) =>
                Array.from({ length: GRID_DIM }, (__, col) => {
                  const key = `${col}-${row}`;
                  const isCenter = activeCell.col === col && activeCell.row === row;
                  const isFocusVisible = focusedKey === key;
                  const inWin = isInWindow(col, row);
                  return (
                    <rect
                      key={key}
                      ref={(node) => {
                        if (node) {
                          cellRefs.current.set(key, node);
                        } else {
                          cellRefs.current.delete(key);
                        }
                      }}
                      x={col * CELL_PX}
                      y={row * CELL_PX}
                      width={CELL_PX}
                      height={CELL_PX}
                      tabIndex={isCenter ? 0 : -1}
                      role="button"
                      aria-label={`Grid cell (${col}, ${row}) with ${dataset.cellCounts[row][col]} orders`}
                      data-testid={`spatial-cell-${col}-${row}`}
                      onMouseEnter={() => handleUserProbe({ col, row })}
                      onFocus={(event) => {
                        handleUserProbe({ col, row });
                        if (event.currentTarget.matches(":focus-visible")) {
                          setFocusedKey(key);
                        }
                      }}
                      onBlur={() => {
                        setFocusedKey((prev) => (prev === key ? null : prev));
                      }}
                      onClick={() => handleUserProbe({ col, row })}
                      onKeyDown={(event) => handleCellKeyDown(event, col, row)}
                      fill={inWin ? "var(--accent-wash)" : "transparent"}
                      stroke={isFocusVisible ? "var(--ink)" : isCenter ? "var(--accent)" : "var(--border)"}
                      strokeOpacity={isFocusVisible ? 1 : isCenter ? 1 : inWin ? 0.65 : 0.35}
                      strokeWidth={isFocusVisible ? 2.5 : isCenter ? 2 : 1}
                      className="cursor-pointer focus:outline-none"
                    />
                  );
                })
              )}

              {/* Sampled Urban Orders */}
              {dataset.sampleDots.map((dot) => {
                const inWin = isInWindow(dot.col, dot.row);
                return (
                  <circle
                    key={dot.id}
                    cx={dot.x}
                    cy={dot.y}
                    r={inWin ? 2.6 : 1.9}
                    fill={inWin ? "var(--accent)" : "var(--muted)"}
                    fillOpacity={inWin ? 0.95 : 0.4}
                    className="pointer-events-none"
                  />
                );
              })}

              {/* Highlighted Center Cell Outer Outline rendered on top */}
              <rect
                x={activeCell.col * CELL_PX + 0.75}
                y={activeCell.row * CELL_PX + 0.75}
                width={CELL_PX - 1.5}
                height={CELL_PX - 1.5}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                className="pointer-events-none"
              />

              {/* High-contrast Focus-Visible Ring for keyboard navigation */}
              {focusedKey === `${activeCell.col}-${activeCell.row}` && (
                <rect
                  x={activeCell.col * CELL_PX + 3}
                  y={activeCell.row * CELL_PX + 3}
                  width={CELL_PX - 6}
                  height={CELL_PX - 6}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  className="pointer-events-none"
                />
              )}
            </svg>
          </div>

          {/* Spatial Partition Explanation Card */}
          <div className="md:col-span-5 border border-border bg-bg p-5 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text font-semibold">
              SPATIAL PROBE TELEMETRY
            </div>
            <p className="font-sans text-sm leading-[1.6] text-muted text-pretty">
              A driver query inside cell{" "}
              <span className="font-mono font-semibold text-ink">
                ({activeCell.col}, {activeCell.row})
              </span>{" "}
              scans only the surrounding 3×3 window ({neighborCellsCount} of 81 cells ={" "}
              <span className="font-mono font-semibold text-ink">
                {cellCoveragePercent}%
              </span>{" "}
              of the city box) instead of scanning all {density.toLocaleString("en-US")}{" "}
              active orders.
            </p>
            <div className="border-t border-border pt-3 space-y-1.5 font-mono text-[11px] text-ink">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted">CELL ORDERS AT ({activeCell.col}, {activeCell.row})</span>
                <span className="font-semibold tabular-nums">
                  {dataset.cellCounts[activeCell.row][activeCell.col]}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted">3×3 WINDOW COVERAGE</span>
                <span className="font-semibold tabular-nums text-accent-text">
                  {neighborCellsCount}/81 CELLS ({cellCoveragePercent}%)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Readout Strip */}
      <div className="border-t border-border grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border">
        <div className="bg-bg px-5 py-4 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            ACTIVE CELL
          </div>
          <div
            data-testid="spatial-active-cell"
            className="font-mono text-lg sm:text-xl font-semibold tabular-nums text-ink mt-1"
          >
            ({activeCell.col}, {activeCell.row})
          </div>
        </div>

        <div className="bg-bg px-5 py-4 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            NAIVE LINEAR SCAN
          </div>
          <div
            data-testid="spatial-linear-count"
            className="font-mono text-lg sm:text-xl font-semibold tabular-nums text-ink mt-1"
          >
            {density.toLocaleString("en-US")}{" "}
            <span className="text-xs font-normal text-muted">(100%)</span>
          </div>
        </div>

        <div className="bg-bg px-5 py-4 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            SPATIALGRID (3×3)
          </div>
          <div
            data-testid="spatial-window-count"
            className="font-mono text-lg sm:text-xl font-semibold tabular-nums text-accent-text mt-1"
          >
            {windowOrdersCount.toLocaleString("en-US")}{" "}
            <span className="text-xs font-normal text-muted">
              ({windowPercent}%)
            </span>
          </div>
        </div>

        <div className="bg-bg px-5 py-4 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            BENCHMARKED SPEEDUP
          </div>
          <div
            data-testid="spatial-speedup"
            className="font-mono text-lg sm:text-xl font-semibold tabular-nums text-accent-text mt-1"
          >
            {densityMeta.speedup}
          </div>
        </div>
      </div>

      {/* 1-Line Theoretical Ceiling Note */}
      <div className="border-t border-border bg-surface/40 px-6 sm:px-8 py-3 font-mono text-xs text-muted">
        THEORETICAL CEILING // Uniform 9×9 partitioning probes 9/81 cells (11.1% area), capping ideal speedup near ~9× (measured 6.61× peak at N=2,500 due to Python tuple/dict lookup overhead).
      </div>
    </section>
  );
}
