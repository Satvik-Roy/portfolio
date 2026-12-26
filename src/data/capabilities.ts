import type { FlagshipSlug } from "./projects";

export interface CapabilityProof {
  readonly projectSlug: FlagshipSlug;
  readonly projectName: string;
  readonly evidence: string;
  readonly metricBadge: string;
}

export interface CapabilityRow {
  readonly id: string;
  readonly domain: string;
  readonly skill: string;
  readonly summary: string;
  readonly proof: CapabilityProof;
}

export const capabilities: readonly CapabilityRow[] = [
  {
    id: "cap-cpp-broker",
    domain: "SYSTEMS & I/O",
    skill: "C++17 · poll() Event Loops & WAL Persistence",
    summary:
      "Non-blocking socket multiplexing, bounded frame buffers, and append-only write-ahead logging tuned for sub-2ms tail latency.",
    proof: {
      projectSlug: "swifttrack",
      projectName: "SwiftTrack",
      evidence: "Custom C++17 poll()/WAL telemetry broker",
      metricBadge: "39.2k ops/s · 1.93 ms p99 · 8.96 MB RSS",
    },
  },
  {
    id: "cap-go-orchestration",
    domain: "DISTRIBUTED RUNTIME",
    skill: "Go 1.26 · DAG Scheduling & Fault Tolerance",
    summary:
      "Concurrent worker pools, deterministic state transitions, and rapid lease reclamation across process crashes.",
    proof: {
      projectSlug: "crucible",
      projectName: "Crucible",
      evidence: "Go DAG orchestrator surviving SIGKILL injection",
      metricBadge: "1,026.7 tasks/s · 1.69s recovery",
    },
  },
  {
    id: "cap-postgres-mvcc",
    domain: "COORDINATION & STATE",
    skill: "PostgreSQL 16 MVCC · Transactional Leasing & Fencing",
    summary:
      "Consistent distributed work queues using MVCC row locking and monotonic epoch validation without an external broker.",
    proof: {
      projectSlug: "crucible",
      projectName: "Crucible",
      evidence: "Epoch-fenced DAG queue & SHA-256 64 KiB artifact handoff",
      metricBadge: "PG16 MVCC · SHA-256 64 KiB",
    },
  },
  {
    id: "cap-docker-sandbox",
    domain: "ISOLATION & CONTAINERS",
    skill: "Docker SDK · Minimal Multi-Stage Sandboxing",
    summary:
      "Programmatic container lifecycle management with minimal image surfaces for untrusted AI evaluation tasks.",
    proof: {
      projectSlug: "crucible",
      projectName: "Crucible",
      evidence: "Isolated eval sandboxes orchestrated by the 19.9 MB worker binary",
      metricBadge: "19.1 MB API / 19.9 MB Worker",
    },
  },
  {
    id: "cap-spatial-compute",
    domain: "ALGORITHMS & GEOSPATIAL",
    skill: "SpatialGrid Indexing & Python asyncio DBSCAN",
    summary:
      "Grid-indexed proximity queries combined with asynchronous density clustering over live geospatial streams.",
    proof: {
      projectSlug: "swifttrack",
      projectName: "SwiftTrack",
      evidence: "SpatialGrid fleet index paired with DBSCAN clustering",
      metricBadge: "6.61x speedup · eps=0.012",
    },
  },
  {
    id: "cap-telemetry-streams",
    domain: "POLYGLOT INTERFACES",
    skill: "SSE Streaming · Node.js Relay & Leaflet Telemetry",
    summary:
      "Real-time server-sent event streams and low-latency polyglot IPC pipelines surfacing system state to operators.",
    proof: {
      projectSlug: "swifttrack",
      projectName: "SwiftTrack",
      evidence: "SSE execution traces (Crucible) & Node.js/Leaflet relay",
      metricBadge: "SSE + Node.js + Leaflet",
    },
  },
];
