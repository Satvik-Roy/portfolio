"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Play, RotateCcw, ShieldAlert, Zap } from "lucide-react";

type TaskId = "T1" | "T2" | "T3" | "T4";
type WorkerId = "worker-1" | "worker-2";
type TaskStatus = "BLOCKED" | "READY" | "LEASED" | "REAPED" | "SUCCEEDED";
type WorkerStatus = "IDLE" | "EXECUTING" | "KILLED (SIGKILL)";

interface SimTask {
  readonly id: TaskId;
  readonly name: string;
  readonly status: TaskStatus;
  readonly owner: WorkerId | null;
  readonly epoch: number;
  readonly sha256: string | null;
}

interface SimWorker {
  readonly id: WorkerId;
  readonly status: WorkerStatus;
  readonly activeTaskId: TaskId | null;
}

interface SimState {
  readonly runMode: "idle" | "running" | "chaos_active" | "completed";
  readonly tasks: Record<TaskId, SimTask>;
  readonly workers: Record<WorkerId, SimWorker>;
  readonly activeEpoch: number;
  readonly leaseTtlMs: number;
  readonly fencingLog: string;
  readonly zombieAlert: string | null;
  readonly summaryBadge: string | null;
}

const MAX_LEASE_MS = 1500;

const INITIAL_STATE: SimState = {
  runMode: "idle",
  tasks: {
    T1: {
      id: "T1",
      name: "generate_cases",
      status: "READY",
      owner: null,
      epoch: 0,
      sha256: null,
    },
    T2: {
      id: "T2",
      name: "eval_alpha",
      status: "BLOCKED",
      owner: null,
      epoch: 0,
      sha256: null,
    },
    T3: {
      id: "T3",
      name: "eval_beta",
      status: "BLOCKED",
      owner: null,
      epoch: 0,
      sha256: null,
    },
    T4: {
      id: "T4",
      name: "aggregate_verdict",
      status: "BLOCKED",
      owner: null,
      epoch: 0,
      sha256: null,
    },
  },
  workers: {
    "worker-1": { id: "worker-1", status: "IDLE", activeTaskId: null },
    "worker-2": { id: "worker-2", status: "IDLE", activeTaskId: null },
  },
  activeEpoch: 0,
  leaseTtlMs: MAX_LEASE_MS,
  fencingLog: "IDLE // T1 READY FOR SKIP LOCKED DISPATCH",
  zombieAlert: null,
  summaryBadge: null,
};

const ARTIFACT_HASHES: Record<TaskId, string> = {
  T1: "sha256:4c8e..a91",
  T2: "sha256:9f4a..21b",
  T3: "sha256:7d12..c04",
  T4: "sha256:e31b..88f",
};

function getNodeColors(status: TaskStatus): {
  stroke: string;
  badgeFill: string;
  badgeText: string;
} {
  switch (status) {
    case "LEASED":
      return {
        stroke: "var(--accent)",
        badgeFill: "var(--accent)",
        badgeText: "var(--accent-ink)",
      };
    case "REAPED":
      return {
        stroke: "var(--accent)",
        badgeFill: "var(--accent)",
        badgeText: "var(--accent-ink)",
      };
    case "SUCCEEDED":
      return {
        stroke: "var(--ink)",
        badgeFill: "var(--ink)",
        badgeText: "var(--bg)",
      };
    case "READY":
      return {
        stroke: "var(--border)",
        badgeFill: "var(--surface)",
        badgeText: "var(--ink)",
      };
    case "BLOCKED":
      return {
        stroke: "var(--border)",
        badgeFill: "var(--surface)",
        badgeText: "var(--muted)",
      };
  }
}

export function CrucibleChaosSim() {
  const [sim, setSim] = useState<SimState>(INITIAL_STATE);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const timersRef = useRef<number[]>([]);
  const ttlIntervalRef = useRef<number | null>(null);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
    if (ttlIntervalRef.current !== null) {
      window.clearInterval(ttlIntervalRef.current);
      ttlIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, [clearAllTimers]);

  const scheduleStep = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timersRef.current.push(id);
  }, []);

  const startLeaseTicker = useCallback(() => {
    if (ttlIntervalRef.current !== null) {
      window.clearInterval(ttlIntervalRef.current);
    }
    if (prefersReducedMotion) {
      return;
    }
    ttlIntervalRef.current = window.setInterval(() => {
      setSim((prev) => {
        if (prev.runMode !== "running") return prev;
        const nextTtl = prev.leaseTtlMs <= 200 ? MAX_LEASE_MS : prev.leaseTtlMs - 150;
        return { ...prev, leaseTtlMs: nextTtl };
      });
    }, 150);
  }, [prefersReducedMotion]);

  const handleReset = useCallback(() => {
    clearAllTimers();
    setSim(INITIAL_STATE);
  }, [clearAllTimers]);

  const handleRunDag = useCallback(() => {
    clearAllTimers();
    const stepUnit = prefersReducedMotion ? 260 : 950;

    // Step 1: worker-1 claims T1 via FOR UPDATE SKIP LOCKED
    setSim({
      ...INITIAL_STATE,
      runMode: "running",
      activeEpoch: 1,
      leaseTtlMs: MAX_LEASE_MS,
      fencingLog: "SKIP LOCKED // worker-1 leased T1 generate_cases (ep:1)",
      tasks: {
        ...INITIAL_STATE.tasks,
        T1: { ...INITIAL_STATE.tasks.T1, status: "LEASED", owner: "worker-1", epoch: 1 },
      },
      workers: {
        "worker-1": { id: "worker-1", status: "EXECUTING", activeTaskId: "T1" },
        "worker-2": { id: "worker-2", status: "IDLE", activeTaskId: null },
      },
    });
    startLeaseTicker();

    // Step 2: T1 commits sha256 artifact, unlocking T2 (worker-1) & T3 (worker-2)
    scheduleStep(() => {
      setSim((prev) => {
        if (prev.runMode !== "running") return prev;
        return {
          ...prev,
          activeEpoch: 1,
          leaseTtlMs: MAX_LEASE_MS,
          fencingLog:
            "COMMIT T1 (sha256:4c8e..a91) // SKIP LOCKED -> worker-1:T2 & worker-2:T3 (ep:1)",
          tasks: {
            T1: {
              ...prev.tasks.T1,
              status: "SUCCEEDED",
              owner: null,
              epoch: 1,
              sha256: ARTIFACT_HASHES.T1,
            },
            T2: { ...prev.tasks.T2, status: "LEASED", owner: "worker-1", epoch: 1 },
            T3: { ...prev.tasks.T3, status: "LEASED", owner: "worker-2", epoch: 1 },
            T4: { ...prev.tasks.T4, status: "BLOCKED" },
          },
          workers: {
            "worker-1": { id: "worker-1", status: "EXECUTING", activeTaskId: "T2" },
            "worker-2": { id: "worker-2", status: "EXECUTING", activeTaskId: "T3" },
          },
        };
      });
    }, stepUnit);

    // Step 3: T2 & T3 commit artifacts, promoting T4 to READY -> leased by worker-2
    scheduleStep(() => {
      setSim((prev) => {
        if (prev.runMode !== "running") return prev;
        return {
          ...prev,
          activeEpoch: 1,
          leaseTtlMs: MAX_LEASE_MS,
          fencingLog:
            "COMMIT T2 & T3 // PROMOTED T4 aggregate_verdict -> worker-2 leased (ep:1)",
          tasks: {
            ...prev.tasks,
            T2: {
              ...prev.tasks.T2,
              status: "SUCCEEDED",
              owner: null,
              epoch: 1,
              sha256: ARTIFACT_HASHES.T2,
            },
            T3: {
              ...prev.tasks.T3,
              status: "SUCCEEDED",
              owner: null,
              epoch: 1,
              sha256: ARTIFACT_HASHES.T3,
            },
            T4: { ...prev.tasks.T4, status: "LEASED", owner: "worker-2", epoch: 1 },
          },
          workers: {
            "worker-1": { id: "worker-1", status: "IDLE", activeTaskId: null },
            "worker-2": { id: "worker-2", status: "EXECUTING", activeTaskId: "T4" },
          },
        };
      });
    }, stepUnit * 2.2);

    // Step 4: T4 completes cleanly
    scheduleStep(() => {
      clearAllTimers();
      setSim((prev) => {
        if (prev.runMode !== "running") return prev;
        return {
          ...prev,
          runMode: "completed",
          leaseTtlMs: MAX_LEASE_MS,
          fencingLog: "DAG COMPLETE // 4/4 SUCCEEDED · 0 DUPLICATE COMMITS",
          summaryBadge: "4/4 SUCCEEDED · 0 DUPLICATE COMMITS",
          tasks: {
            ...prev.tasks,
            T4: {
              ...prev.tasks.T4,
              status: "SUCCEEDED",
              owner: null,
              epoch: 1,
              sha256: ARTIFACT_HASHES.T4,
            },
          },
          workers: {
            "worker-1": { id: "worker-1", status: "IDLE", activeTaskId: null },
            "worker-2": { id: "worker-2", status: "IDLE", activeTaskId: null },
          },
        };
      });
    }, stepUnit * 3.3);
  }, [clearAllTimers, prefersReducedMotion, scheduleStep, startLeaseTicker]);

  const handleSigkillWorker1 = useCallback(() => {
    const killedTaskId = sim.workers["worker-1"].activeTaskId;
    if (!killedTaskId || sim.workers["worker-1"].status === "KILLED (SIGKILL)") {
      return;
    }

    clearAllTimers();
    const drainDelay = prefersReducedMotion ? 80 : 420;
    const reapDelay = prefersReducedMotion ? 160 : 880;
    const zombieDelay = prefersReducedMotion ? 240 : 1400;

    // Immediate SIGKILL: worker-1 stops heartbeating, lease bar drains to 0ms
    setSim((prev) => ({
      ...prev,
      runMode: "chaos_active",
      leaseTtlMs: 0,
      fencingLog: `SIGKILL -> worker-1 killed while holding ${killedTaskId} (ep:1) · lease expired (0ms)`,
      zombieAlert: null,
      workers: {
        ...prev.workers,
        "worker-1": { id: "worker-1", status: "KILLED (SIGKILL)", activeTaskId: null },
      },
    }));

    // Step A: Reaper sweeps expired lease -> ep:1 => ep:2, reassigns to worker-2
    scheduleStep(() => {
      setSim((prev) => {
        const nextTasks = { ...prev.tasks };
        nextTasks[killedTaskId] = {
          ...nextTasks[killedTaskId],
          status: "REAPED",
          owner: "worker-2",
          epoch: 2,
        };
        // If T3 was leased by worker-2 in parallel, finish T3 cleanly
        if (killedTaskId === "T2" && nextTasks.T3.status === "LEASED") {
          nextTasks.T3 = {
            ...nextTasks.T3,
            status: "SUCCEEDED",
            owner: null,
            sha256: ARTIFACT_HASHES.T3,
          };
        }
        return {
          ...prev,
          activeEpoch: 2,
          leaseTtlMs: MAX_LEASE_MS,
          fencingLog: `REAPER // REAPED ${killedTaskId} (ep:1 => ep:2) -> reassigned to worker-2`,
          tasks: nextTasks,
          workers: {
            ...prev.workers,
            "worker-2": { id: "worker-2", status: "EXECUTING", activeTaskId: killedTaskId },
          },
        };
      });
    }, drainDelay);

    // Step B: Simulated Zombie worker-1 late commit -> rejected by epoch fencing
    scheduleStep(() => {
      setSim((prev) => ({
        ...prev,
        activeEpoch: 2,
        fencingLog: `FENCE GUARD // Zombie worker-1 commit on ${killedTaskId} blocked at PostgreSQL CTE`,
        zombieAlert: "REJECTED // ErrLeaseLost (stale ep:1 != active ep:2)",
        tasks: {
          ...prev.tasks,
          [killedTaskId]: {
            ...prev.tasks[killedTaskId],
            status: "LEASED",
            owner: "worker-2",
            epoch: 2,
          },
        },
      }));
    }, reapDelay);

    // Step C: worker-2 completes killedTaskId and drives remainder of DAG to 4/4 SUCCEEDED
    scheduleStep(() => {
      setSim((prev) => {
        const nextTasks = { ...prev.tasks };
        nextTasks[killedTaskId] = {
          ...nextTasks[killedTaskId],
          status: "SUCCEEDED",
          owner: null,
          epoch: 2,
          sha256: ARTIFACT_HASHES[killedTaskId],
        };

        if (killedTaskId === "T1") {
          nextTasks.T2 = { ...nextTasks.T2, status: "LEASED", owner: "worker-2", epoch: 2 };
          nextTasks.T3 = { ...nextTasks.T3, status: "READY", owner: null, epoch: 0 };
          return {
            ...prev,
            fencingLog: `worker-2 committed ${killedTaskId} (ep:2) -> advancing T2 & T3`,
            tasks: nextTasks,
            workers: {
              ...prev.workers,
              "worker-2": { id: "worker-2", status: "EXECUTING", activeTaskId: "T2" },
            },
          };
        }

        // killedTaskId was T2 -> promote T4 to READY & lease by worker-2
        nextTasks.T4 = { ...nextTasks.T4, status: "LEASED", owner: "worker-2", epoch: 2 };
        return {
          ...prev,
          fencingLog: `worker-2 committed T2 (ep:2) -> promoted T4 aggregate_verdict`,
          tasks: nextTasks,
          workers: {
            ...prev.workers,
            "worker-2": { id: "worker-2", status: "EXECUTING", activeTaskId: "T4" },
          },
        };
      });
    }, zombieDelay);

    if (killedTaskId === "T1") {
      scheduleStep(() => {
        setSim((prev) => ({
          ...prev,
          fencingLog: "worker-2 committed T2 & T3 (ep:2) -> promoted T4 aggregate_verdict",
          tasks: {
            ...prev.tasks,
            T2: {
              ...prev.tasks.T2,
              status: "SUCCEEDED",
              owner: null,
              epoch: 2,
              sha256: ARTIFACT_HASHES.T2,
            },
            T3: {
              ...prev.tasks.T3,
              status: "SUCCEEDED",
              owner: null,
              epoch: 2,
              sha256: ARTIFACT_HASHES.T3,
            },
            T4: { ...prev.tasks.T4, status: "LEASED", owner: "worker-2", epoch: 2 },
          },
          workers: {
            ...prev.workers,
            "worker-2": { id: "worker-2", status: "EXECUTING", activeTaskId: "T4" },
          },
        }));
      }, zombieDelay + (prefersReducedMotion ? 160 : 680));
    }

    // Final completion: T4 succeeds cleanly
    scheduleStep(() => {
      clearAllTimers();
      setSim((prev) => ({
        ...prev,
        runMode: "completed",
        leaseTtlMs: MAX_LEASE_MS,
        fencingLog:
          "RECOVERY COMPLETE // worker-2 finished DAG · 4/4 SUCCEEDED · 0 DUPLICATE COMMITS",
        summaryBadge: "4/4 SUCCEEDED · 0 DUPLICATE COMMITS",
        tasks: {
          ...prev.tasks,
          T4: {
            ...prev.tasks.T4,
            status: "SUCCEEDED",
            owner: null,
            epoch: 2,
            sha256: ARTIFACT_HASHES.T4,
          },
        },
        workers: {
          ...prev.workers,
          "worker-2": { id: "worker-2", status: "IDLE", activeTaskId: null },
        },
      }));
    }, zombieDelay + (killedTaskId === "T1" ? (prefersReducedMotion ? 320 : 1360) : (prefersReducedMotion ? 180 : 720)));
  }, [clearAllTimers, prefersReducedMotion, scheduleStep, sim.workers]);

  const canSigkill =
    sim.workers["worker-1"].activeTaskId !== null &&
    sim.workers["worker-1"].status !== "KILLED (SIGKILL)";

  const leaseRatio = Math.max(0, Math.min(100, (sim.leaseTtlMs / MAX_LEASE_MS) * 100));

  const renderNode = (
    task: SimTask,
    x: number,
    y: number
  ) => {
    const colors = getNodeColors(task.status);
    const badgeLabel = `${task.id} · ${task.status}`;
    const badgeWidth = Math.max(104, Math.ceil(badgeLabel.length * 7.2 + 16));
    return (
      <g key={task.id} transform={`translate(${x}, ${y})`}>
        <rect
          width="212"
          height="92"
          fill="var(--bg)"
          stroke={colors.stroke}
          strokeWidth={task.status === "LEASED" || task.status === "REAPED" ? "1.75" : "1.25"}
        />
        <rect width={badgeWidth} height="22" fill={colors.badgeFill} />
        <text
          x="8"
          y="15"
          fill={colors.badgeText}
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          {badgeLabel}
        </text>
        <text
          x="204"
          y="15"
          textAnchor="end"
          fill="var(--muted)"
          fontSize="11"
          fontFamily="var(--font-jetbrains-mono)"
        >
          ep:{task.epoch}
        </text>
        <text
          x="10"
          y="44"
          fill="var(--ink)"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          {task.name}
        </text>
        <text
          x="10"
          y="64"
          fill="var(--muted)"
          fontSize="11"
          fontFamily="var(--font-jetbrains-mono)"
        >
          {task.owner ? `owner: ${task.owner}` : task.sha256 ?? "awaiting upstream"}
        </text>
        <text
          x="10"
          y="82"
          fill={task.sha256 ? "var(--accent-text)" : "var(--muted)"}
          fontSize="11"
          fontFamily="var(--font-jetbrains-mono)"
        >
          {task.sha256 ? "VERIFIED ARTIFACT" : "MVCC ROW LOCK"}
        </text>
      </g>
    );
  };

  return (
    <section
      aria-labelledby="crucible-chaos-lab-heading"
      className="border-b border-border"
    >
      {/* Header Strip */}
      <div className="border-b border-border bg-surface/60 px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="crucible-chaos-lab-heading"
          className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink text-balance"
        >
          INTERACTIVE LAB {"//"} LEASE_EPOCH FENCING &amp; SIGKILL RECOVERY
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text font-semibold">
          SIMULATED MVCC + REAPER STATE MACHINE
        </span>
      </div>

      {/* Controls & Worker Badges Bar */}
      <div className="border-b border-border bg-bg px-6 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            data-testid="crucible-sim-run"
            data-idle={sim.runMode === "idle" ? "true" : "false"}
            onClick={handleRunDag}
            className={`inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              sim.runMode === "idle"
                ? "bg-accent text-accent-ink border-border hover:brightness-95"
                : "bg-surface/70 text-ink border-border hover:bg-surface hover:border-accent"
            }`}
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>RUN DIAMOND DAG</span>
          </button>

          <button
            type="button"
            data-testid="crucible-sim-sigkill"
            disabled={!canSigkill}
            onClick={handleSigkillWorker1}
            className={`inline-flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
              canSigkill
                ? "bg-bg hover:bg-accent hover:text-accent-ink text-ink cursor-pointer"
                : "bg-surface/40 text-muted opacity-55 cursor-not-allowed"
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
            <span>SIGKILL WORKER-1</span>
          </button>

          <button
            type="button"
            data-testid="crucible-sim-reset"
            onClick={handleReset}
            className="inline-flex items-center gap-2 border border-border bg-bg hover:bg-surface px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em] text-ink transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>RESET</span>
          </button>
        </div>

        {/* Live Worker Status Badges */}
        <div className="flex flex-wrap items-center gap-2.5">
          {(["worker-1", "worker-2"] as const).map((wId) => {
            const w = sim.workers[wId];
            const isKilled = w.status === "KILLED (SIGKILL)";
            const isExec = w.status === "EXECUTING";
            return (
              <div
                key={w.id}
                data-testid={`crucible-worker-badge-${w.id}`}
                className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] flex items-center gap-2 ${
                  isKilled
                    ? "border-accent bg-accent text-accent-ink font-semibold"
                    : isExec
                      ? "border-accent bg-surface text-ink font-semibold"
                      : "border-border bg-bg text-muted"
                }`}
              >
                <span className="font-semibold">{w.id}</span>
                <span>·</span>
                <span>{w.status}</span>
                {w.activeTaskId ? <span>[{w.activeTaskId}]</span> : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Diamond DAG Blueprint Canvas */}
      <div className="bg-blueprint-grid p-5 sm:p-8">
        <div className="border border-border bg-bg p-4 sm:p-5">
          <svg
            viewBox="0 0 820 236"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Interactive 4-node diamond DAG showing task leasing, artifact sha256 handoff, and epoch fencing"
          >
            {/* Orthogonal DAG edges */}
            <g stroke="var(--border)" strokeWidth="1.25" fill="none">
              <path d="M 232 118 L 268 118 L 268 62 L 304 62" />
              <path d="M 232 118 L 268 118 L 268 174 L 304 174" />
              <path d="M 516 62 L 552 62 L 552 118 L 588 118" />
              <path d="M 516 174 L 552 174 L 552 118 L 588 118" />
            </g>

            {/* Edge artifact tags when parent succeeded */}
            {sim.tasks.T1.sha256 && (
              <g transform="translate(236, 108)">
                <rect width="64" height="20" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.25" />
                <text
                  x="32"
                  y="14"
                  textAnchor="middle"
                  fill="var(--accent-text)"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono)"
                >
                  SHA-256
                </text>
              </g>
            )}
            {(sim.tasks.T2.sha256 || sim.tasks.T3.sha256) && (
              <g transform="translate(520, 108)">
                <rect width="64" height="20" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.25" />
                <text
                  x="32"
                  y="14"
                  textAnchor="middle"
                  fill="var(--accent-text)"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-jetbrains-mono)"
                >
                  SHA-256
                </text>
              </g>
            )}

            {renderNode(sim.tasks.T1, 20, 72)}
            {renderNode(sim.tasks.T2, 304, 16)}
            {renderNode(sim.tasks.T3, 304, 128)}
            {renderNode(sim.tasks.T4, 588, 72)}
          </svg>
        </div>

        {/* Zombie Rejection Alert or Completion Strip */}
        {(sim.zombieAlert || sim.summaryBadge) && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            {sim.zombieAlert && (
              <div
                role="status"
                data-testid="crucible-zombie-rejection"
                className="inline-flex items-center gap-2 border border-border bg-accent text-accent-ink px-3.5 py-2 font-mono text-xs font-semibold tracking-[0.04em]"
              >
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{sim.zombieAlert}</span>
              </div>
            )}

            {sim.summaryBadge && (
              <div
                data-testid="crucible-sim-summary"
                className="inline-flex items-center gap-2 border border-border bg-bg px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink"
              >
                <span className="w-2 h-2 bg-accent" aria-hidden="true" />
                <span>{sim.summaryBadge}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Postgres State Ledger Strip */}
      <div className="border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-border">
        <div className="lg:col-span-2 bg-bg px-5 py-3.5 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            ACTIVE EPOCH
          </div>
          <div
            data-testid="crucible-sim-epoch"
            className="font-mono text-lg font-semibold tabular-nums text-accent-text mt-0.5"
          >
            ep:{sim.activeEpoch}
          </div>
        </div>

        <div className="lg:col-span-4 bg-bg px-5 py-3.5 min-w-0">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em]">
            <span className="text-muted">LEASE TTL (1500MS)</span>
            <span className="font-semibold tabular-nums text-ink">
              {sim.leaseTtlMs} ms
            </span>
          </div>
          <div className="w-full h-2.5 border border-border bg-surface/60 mt-2 overflow-hidden">
            <div
              style={{ width: `${leaseRatio}%` }}
              className={`h-full transition-[width] duration-150 motion-reduce:transition-none ${
                sim.leaseTtlMs === 0 ? "bg-accent" : "bg-ink"
              }`}
            />
          </div>
        </div>

        <div className="lg:col-span-6 bg-bg px-5 py-3.5 min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            POSTGRES FENCING LEDGER
          </div>
          <div
            data-testid="crucible-fencing-log"
            className="font-mono text-xs text-ink mt-1 truncate"
            title={sim.fencingLog}
          >
            {sim.fencingLog}
          </div>
        </div>
      </div>
    </section>
  );
}
