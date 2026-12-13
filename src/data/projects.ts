export type FlagshipSlug = "crucible" | "swifttrack";

export interface TelemetryFigure {
  readonly label: string;
  readonly value: string;
  readonly unit?: string;
  readonly context: string;
}

export interface BenchmarkLedgerRow {
  readonly id: string;
  readonly subsystem: string;
  readonly metric: string;
  readonly measured: string;
  readonly phase: string;
  readonly invariant: string;
}

export interface BlueprintNode {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly detail: string;
}

export interface FlagshipProject {
  readonly index: string;
  readonly slug: FlagshipSlug;
  readonly name: string;
  readonly codename: string;
  readonly tagline: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly repoUrl: string;
  readonly verificationTag: string;
  readonly blueprintTitle: string;
  readonly blueprintCallouts: readonly [string, string, string];
  readonly blueprintNodes: readonly BlueprintNode[];
  readonly insetLabel: string;
  readonly insetSummary: string;
  readonly heroMetrics: readonly TelemetryFigure[];
  readonly highlights: readonly string[];
  readonly benchmarks: readonly BenchmarkLedgerRow[];
  readonly phase2PreviewTopics: readonly string[];
}

export interface ArchiveProject {
  readonly index: string;
  readonly slug: string;
  readonly name: string;
  readonly repoName: string;
  readonly stack: readonly string[];
  readonly summary: string;
  readonly repoUrl: string;
}

export const flagshipProjects: readonly FlagshipProject[] = [
  {
    index: "01",
    slug: "crucible",
    name: "Crucible",
    codename: "SYS-01 // CRUCIBLE",
    tagline: "Distributed Sandboxed AI Eval & DAG Execution Engine",
    summary:
      "Fault-tolerant DAG workflow scheduler and isolated container runtime engineered in Go 1.26 with PostgreSQL 16 MVCC task leasing, Docker SDK sandboxing, SHA-256 epoch-fenced artifact handoffs, and live SSE execution streams.",
    stack: ["Go 1.26", "PostgreSQL 16", "Docker SDK", "SSE"],
    repoUrl: "https://github.com/Satvik-Roy/Crucible",
    verificationTag: "PHASE 4/5 & 13.5 VERIFIED",
    blueprintTitle: "FIG. 01 // CRUCIBLE DAG & MVCC ORCHESTRATOR",
    blueprintCallouts: [
      "847.6 TASKS/S DISPATCH",
      "1.69S SIGKILL FAILOVER",
      "SHA-256 64KiB FENCED",
    ],
    blueprintNodes: [
      {
        id: "dag",
        code: "N01",
        title: "DAG PLANNER",
        detail: "Topological readiness & dependency resolution",
      },
      {
        id: "pg",
        code: "N02",
        title: "PG16 MVCC LEASE",
        detail: "847.6 tasks/s transactional dispatch & epoch fencing",
      },
      {
        id: "sandbox",
        code: "N03",
        title: "DOCKER SANDBOX",
        detail: "19MB minimal runtime image via Docker SDK",
      },
      {
        id: "artifact",
        code: "N04",
        title: "ARTIFACT + SSE",
        detail: "SHA-256 verified 64KiB handoff & live event stream",
      },
    ],
    insetLabel: "INVARIANT // EPOCH-FENCED LEASE RECOVERY",
    insetSummary:
      "Survives hard SIGKILL worker termination in 1.69s without split-brain writes via epoch-fenced SHA-256 64KiB artifact handoffs.",
    heroMetrics: [
      {
        label: "Scheduler Dispatch",
        value: "847.6",
        unit: "tasks/s",
        context: "PostgreSQL 16 MVCC DAG scheduler",
      },
      {
        label: "Chaos Recovery",
        value: "1.69s",
        context: "SIGKILL worker lease failover",
      },
      {
        label: "Runtime Image",
        value: "19MB",
        context: "Minimal sandbox container footprint",
      },
      {
        label: "Artifact Handoff",
        value: "64KiB",
        context: "SHA-256 epoch-fenced payload integrity",
      },
    ],
    highlights: [
      "847.6 tasks/s PostgreSQL 16 MVCC DAG scheduler throughput",
      "1.69s automated failover recovery under SIGKILL chaos injection",
      "19MB minimal Docker SDK container image with strict execution isolation",
      "SHA-256 epoch-fenced 64KiB artifact handoff with real-time SSE telemetry",
    ],
    benchmarks: [
      {
        id: "crucible-throughput",
        subsystem: "PostgreSQL 16 MVCC Scheduler",
        metric: "DAG Dispatch Throughput",
        measured: "847.6 tasks/s",
        phase: "Phase 4/5 & 13.5",
        invariant: "Zero duplicate task claims across concurrent workers",
      },
      {
        id: "crucible-chaos",
        subsystem: "Lease & Fault Recovery",
        metric: "SIGKILL Chaos Recovery Time",
        measured: "1.69s",
        phase: "Phase 4/5 & 13.5",
        invariant: "Stale worker fenced by monotonic epoch before re-lease",
      },
      {
        id: "crucible-image",
        subsystem: "Docker SDK Sandbox",
        metric: "Container Image Footprint",
        measured: "19MB",
        phase: "Phase 4/5 & 13.5",
        invariant: "Minimal attack surface isolated runtime image",
      },
      {
        id: "crucible-artifact",
        subsystem: "Artifact Integrity Pipeline",
        metric: "Epoch-Fenced Handoff Block",
        measured: "64KiB (SHA-256)",
        phase: "Phase 4/5 & 13.5",
        invariant: "Content digest + epoch validation rejects zombie writes",
      },
    ],
    phase2PreviewTopics: [
      "PostgreSQL 16 MVCC lease schema & epoch fencing state machine",
      "SIGKILL chaos benchmark harness & 1.69s recovery timeline trace",
      "Docker SDK sandbox isolation boundaries & 19MB build recipe",
      "SHA-256 64KiB artifact handoff & SSE multiplex streaming protocol",
    ],
  },
  {
    index: "02",
    slug: "swifttrack",
    name: "SwiftTrack",
    codename: "SYS-02 // SWIFTTRACK",
    tagline: "Polyglot Real-Time Urban Logistics Simulator",
    summary:
      "High-throughput urban fleet telemetry simulator uniting a zero-bloat C++17 poll()/WAL message broker, SpatialGrid indexing, Python asyncio DBSCAN hotspot clustering, Node.js API relay, and Leaflet live fleet visualization.",
    stack: ["C++17", "Python asyncio", "Node.js", "Leaflet", "Docker"],
    repoUrl: "https://github.com/Satvik-Roy/SwiftTrack",
    verificationTag: "PHASE 4/5 & 13.5 VERIFIED",
    blueprintTitle: "FIG. 02 // SWIFTTRACK C++17 WAL BROKER & SPATIAL ENGINE",
    blueprintCallouts: [
      "39.2K OPS/S BROKER",
      "1.93MS P99 · 8.96MB RSS",
      "6.61X SPATIALGRID",
    ],
    blueprintNodes: [
      {
        id: "broker",
        code: "N01",
        title: "C++17 POLL() WAL",
        detail: "39.2k ops/s non-blocking event loop & WAL",
      },
      {
        id: "spatial",
        code: "N02",
        title: "SPATIALGRID CORE",
        detail: "6.61x proximity lookup acceleration",
      },
      {
        id: "cluster",
        code: "N03",
        title: "ASYNCIO DBSCAN",
        detail: "eps=0.012 real-time urban demand clustering",
      },
      {
        id: "ui",
        code: "N04",
        title: "NODE + LEAFLET",
        detail: "1.93ms p99 broker relay to live fleet map",
      },
    ],
    insetLabel: "INVARIANT // BOUNDED MEMORY TELEMETRY",
    insetSummary:
      "C++17 poll()/WAL broker sustains 39.2k ops/s at 1.93ms p99 tail latency inside an 8.96MB peak RSS envelope.",
    heroMetrics: [
      {
        label: "Broker Throughput",
        value: "39.2k",
        unit: "ops/s",
        context: "C++17 poll()/WAL event broker",
      },
      {
        label: "Tail Latency",
        value: "1.93ms",
        unit: "p99",
        context: "End-to-end broker dispatch latency",
      },
      {
        label: "Peak Memory",
        value: "8.96MB",
        unit: "RSS",
        context: "C++17 broker resident footprint",
      },
      {
        label: "Spatial Speedup",
        value: "6.61x",
        context: "SpatialGrid vs baseline scan + DBSCAN eps=0.012",
      },
    ],
    highlights: [
      "39.2k ops/s custom C++17 poll() multiplexed broker with WAL durability",
      "1.93ms p99 tail latency within 8.96MB peak RSS memory footprint",
      "6.61x SpatialGrid spatial query acceleration across urban coordinates",
      "Python asyncio DBSCAN (eps=0.012) hotspot pipeline into Node.js & Leaflet",
    ],
    benchmarks: [
      {
        id: "swifttrack-throughput",
        subsystem: "C++17 poll()/WAL Broker",
        metric: "Sustained Event Throughput",
        measured: "39.2k ops/s",
        phase: "Phase 4/5 & 13.5",
        invariant: "Single-process non-blocking I/O with append-only WAL",
      },
      {
        id: "swifttrack-p99",
        subsystem: "C++17 poll()/WAL Broker",
        metric: "p99 Dispatch Latency",
        measured: "1.93ms",
        phase: "Phase 4/5 & 13.5",
        invariant: "Bounded queue backpressure keeps tail latency sub-2ms",
      },
      {
        id: "swifttrack-rss",
        subsystem: "Broker Memory Profile",
        metric: "Peak Resident Set Size (RSS)",
        measured: "8.96MB",
        phase: "Phase 4/5 & 13.5",
        invariant: "Compact frame buffers without runtime GC pauses",
      },
      {
        id: "swifttrack-spatial",
        subsystem: "SpatialGrid & DBSCAN Engine",
        metric: "Proximity Speedup & Clustering",
        measured: "6.61x · eps=0.012",
        phase: "Phase 4/5 & 13.5",
        invariant: "Uniform grid partitioning paired with Python asyncio DBSCAN",
      },
    ],
    phase2PreviewTopics: [
      "C++17 poll() reactor loop & zero-overhead WAL binary framing",
      "Memory layout analysis behind 8.96MB peak RSS at 39.2k ops/s",
      "SpatialGrid 6.61x cell partitioning math vs brute-force baseline",
      "Python asyncio DBSCAN (eps=0.012) -> Node.js -> Leaflet streaming bridge",
    ],
  },
];

export const archiveProjects: readonly ArchiveProject[] = [
  {
    index: "03",
    slug: "aws-serverless-url-shortener",
    name: "AWS Serverless URL Shortener",
    repoName: "aws-serverless-url-shortener",
    stack: ["AWS Lambda", "JavaScript"],
    summary:
      "Stateless serverless URL shortening and redirection service implemented on AWS Lambda and JavaScript.",
    repoUrl: "https://github.com/Satvik-Roy/aws-serverless-url-shortener",
  },
];

export function getFlagshipBySlug(slug: string): FlagshipProject | undefined {
  return flagshipProjects.find((project) => project.slug === slug);
}
