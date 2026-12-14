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
      "847.6 TASKS/S DISPATCH",
      "1.69S SIGKILL FAILOVER",
      "SHA-256 64KiB FENCED",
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
        verificationScope: "Concurrency Suite (c=16)",
        invariant: "Zero duplicate task claims across concurrent workers",
      },
      {
        id: "crucible-chaos",
        subsystem: "Lease & Fault Recovery",
        metric: "SIGKILL Chaos Recovery Time",
        measured: "1.69s",
        verificationScope: "Chaos SIGKILL Injection",
        invariant: "Stale worker fenced by monotonic epoch before re-lease",
      },
      {
        id: "crucible-image",
        subsystem: "Docker SDK Sandbox",
        metric: "Container Image Footprint",
        measured: "19MB",
        verificationScope: "Multi-Stage OCI Build",
        invariant: "Minimal attack surface isolated runtime image",
      },
      {
        id: "crucible-artifact",
        subsystem: "Artifact Integrity Pipeline",
        metric: "Epoch-Fenced Handoff Block",
        measured: "64KiB (SHA-256)",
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
      "1.93MS P99 · 8.96MB RSS",
      "6.61X SPATIALGRID",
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
        verificationScope: "20-Publisher Load Run",
        invariant: "Single-process non-blocking I/O with append-only WAL",
      },
      {
        id: "swifttrack-p99",
        subsystem: "C++17 poll()/WAL Broker",
        metric: "p99 Dispatch Latency",
        measured: "1.93ms",
        verificationScope: "20-Publisher Load Run",
        invariant: "Bounded queue backpressure keeps tail latency sub-2ms",
      },
      {
        id: "swifttrack-rss",
        subsystem: "Broker Memory Profile",
        metric: "Peak Resident Set Size (RSS)",
        measured: "8.96MB",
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
