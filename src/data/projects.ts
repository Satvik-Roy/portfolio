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
  readonly verificationScope: string;
  readonly invariant: string;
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
  readonly insetLabel: string;
  readonly insetSummary: string;
  readonly heroMetrics: readonly TelemetryFigure[];
  readonly highlights: readonly string[];
  readonly benchmarks: readonly BenchmarkLedgerRow[];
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
      "Fault-tolerant DAG workflow engine in Go 1.26 with PostgreSQL 16 MVCC leasing, hardened Docker SDK sandboxes, and epoch-fenced SHA-256 artifact streams.",
    stack: ["Go 1.26", "PostgreSQL 16", "Docker SDK", "SSE"],
    repoUrl: "https://github.com/Satvik-Roy/Crucible",
    verificationTag: "GO 1.26 // CHAOS + E2E VERIFIED",
    blueprintTitle: "FIG. 01 // CRUCIBLE DAG & MVCC ORCHESTRATOR",
    blueprintCallouts: [
      "1,026.7 TASKS/S DISPATCH",
      "1.69s SIGKILL FAILOVER",
      "SHA-256 64 KiB FENCED",
    ],
    insetLabel: "INVARIANT // EPOCH-FENCED LEASE RECOVERY",
    insetSummary:
      "Survives hard SIGKILL worker termination in 1.69s without split-brain writes via epoch-fenced SHA-256 64 KiB artifact handoffs.",
    heroMetrics: [
      {
        label: "Scheduler Dispatch",
        value: "1,026.7",
        unit: "tasks/s",
        context: "PostgreSQL 16 MVCC DAG scheduler (c=32)",
      },
      {
        label: "Chaos Recovery",
        value: "1.69s",
        context: "SIGKILL worker lease failover (1,694.39 ms)",
      },
      {
        label: "API / Worker Images",
        value: "19.1 / 19.9",
        unit: "MB",
        context: "Multi-stage Alpine API & worker binaries",
      },
      {
        label: "Artifact Handoff",
        value: "64 KiB",
        context: "SHA-256 epoch-fenced payload integrity",
      },
    ],
    highlights: [
      "1,026.66 tasks/s PostgreSQL 16 MVCC DAG scheduler throughput (c=32)",
      "1.69s (1,694.39 ms) automated failover recovery under SIGKILL chaos injection",
      "61.32 ms cross-worker run cancellation via pg_notify('crucible_cancel')",
      "19.1 MB API / 19.9 MB worker multi-stage Alpine images + 64 KiB SHA-256 artifact handoff",
    ],
    benchmarks: [
      {
        id: "crucible-throughput",
        subsystem: "PostgreSQL 16 MVCC Scheduler",
        metric: "DAG Dispatch Throughput",
        measured: "1,026.66 tasks/s",
        verificationScope: "Concurrency Suite (c=32)",
        invariant: "Zero duplicate claims or deadlocks across concurrent workers",
      },
      {
        id: "crucible-chaos",
        subsystem: "Lease & Fault Recovery",
        metric: "SIGKILL Chaos Recovery Time",
        measured: "1,694.39 ms",
        verificationScope: "Chaos SIGKILL Injection",
        invariant: "Stale worker fenced by monotonic epoch before re-lease",
      },
      {
        id: "crucible-cancel",
        subsystem: "Cross-Worker Cancellation",
        metric: "Cluster Cancel-to-Kill Latency",
        measured: "61.32 ms",
        verificationScope: "48 -race Tests + E2E",
        invariant: "pg_notify('crucible_cancel') preempts active sibling containers",
      },
      {
        id: "crucible-image",
        subsystem: "Multi-Stage Alpine Images",
        metric: "API / Worker Image Footprint",
        measured: "19.1 MB / 19.9 MB",
        verificationScope: "Multi-Stage OCI Build",
        invariant: "Non-root crucible API image and isolated worker binary",
      },
      {
        id: "crucible-artifact",
        subsystem: "Artifact Integrity Pipeline",
        metric: "Epoch-Fenced Handoff Block",
        measured: "64 KiB (SHA-256)",
        verificationScope: "E2E Artifact Pipeline",
        invariant: "Content digest + epoch validation rejects zombie writes",
      },
    ],
  },
  {
    index: "02",
    slug: "swifttrack",
    name: "SwiftTrack",
    codename: "SYS-02 // SWIFTTRACK",
    tagline: "Polyglot Real-Time Urban Logistics Simulator",
    summary:
      "Urban fleet telemetry platform uniting a C++17 poll()/WAL broker, SpatialGrid indexing, Python asyncio DBSCAN clustering, Node.js gateway, and Leaflet.",
    stack: ["C++17", "Python asyncio", "Node.js", "Leaflet", "Docker"],
    repoUrl: "https://github.com/Satvik-Roy/SwiftTrack",
    verificationTag: "C++17 // BENCHMARKED",
    blueprintTitle: "FIG. 02 // SWIFTTRACK C++17 WAL BROKER & SPATIAL ENGINE",
    blueprintCallouts: [
      "39.2K OPS/S BROKER",
      "1.93 ms P99 · 8.96 MB RSS",
      "6.61x SPATIALGRID",
    ],
    insetLabel: "INVARIANT // BOUNDED MEMORY TELEMETRY",
    insetSummary:
      "C++17 poll()/WAL broker sustains 39.2k ops/s at 1.93 ms p99 tail latency inside an 8.96 MB peak RSS envelope.",
    heroMetrics: [
      {
        label: "Broker Throughput",
        value: "39.2k",
        unit: "ops/s",
        context: "C++17 poll()/WAL event broker",
      },
      {
        label: "Tail Latency",
        value: "1.93 ms",
        unit: "p99",
        context: "End-to-end broker dispatch latency",
      },
      {
        label: "Peak Memory",
        value: "8.96 MB",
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
      "1.93 ms p99 tail latency within 8.96 MB peak RSS memory footprint",
      "6.61x SpatialGrid spatial query acceleration across urban coordinates",
      "Python asyncio DBSCAN (eps=0.012) hotspot pipeline into Node.js & Leaflet",
    ],
    benchmarks: [
      {
        id: "swifttrack-throughput",
        subsystem: "C++17 poll()/WAL Broker",
        metric: "Sustained Event Throughput",
        measured: "39.2k ops/s",
        verificationScope: "20-Publisher Load Run",
        invariant: "Single-process non-blocking I/O with append-only WAL",
      },
      {
        id: "swifttrack-p99",
        subsystem: "C++17 poll()/WAL Broker",
        metric: "p99 Dispatch Latency",
        measured: "1.93 ms",
        verificationScope: "20-Publisher Load Run",
        invariant: "Bounded queue backpressure keeps tail latency sub-2ms",
      },
      {
        id: "swifttrack-rss",
        subsystem: "Broker Memory Profile",
        metric: "Peak Resident Set Size (RSS)",
        measured: "8.96 MB",
        verificationScope: "WAL Compaction Stress",
        invariant: "Compact frame buffers without runtime GC pauses",
      },
      {
        id: "swifttrack-spatial",
        subsystem: "SpatialGrid & DBSCAN Engine",
        metric: "Proximity Speedup & Clustering",
        measured: "6.61x · eps=0.012",
        verificationScope: "Spatial Benchmark Suite",
        invariant: "Uniform grid partitioning paired with Python asyncio DBSCAN",
      },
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
