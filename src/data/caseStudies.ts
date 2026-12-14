import type { FlagshipSlug } from "./projects";

export interface PipelineStage {
  readonly step: string;
  readonly title: string;
  readonly filePaths: readonly string[];
  readonly mechanism: string;
  readonly invariant: string;
}

export interface BenchmarkBarItem {
  readonly id: string;
  readonly label: string;
  readonly valueDisplay: string;
  readonly numericValue: number;
  readonly ratioPercent: number;
  readonly note: string;
  readonly highlight?: boolean;
}

export interface BenchmarkGroup {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly scaleNote: string;
  readonly items: readonly BenchmarkBarItem[];
}

export interface TelemetrySpecItem {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
}

export interface TradeoffItem {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly detail: string;
}

export interface SpecificationSummaryRow {
  readonly label: string;
  readonly value: string;
}

export interface CaseStudyData {
  readonly slug: FlagshipSlug;
  readonly caseNumber: string;
  readonly nextSlug: FlagshipSlug;
  readonly problemStatement: string;
  readonly architectureOverview: string;
  readonly specificationSummary: readonly SpecificationSummaryRow[];
  readonly mediaCaption: string;
  readonly mediaAlt: string;
  readonly pipelineTitle: string;
  readonly stages: readonly PipelineStage[];
  readonly benchmarkGroups: readonly BenchmarkGroup[];
  readonly supplementaryTelemetry: readonly TelemetrySpecItem[];
  readonly tradeoffsHeading: string;
  readonly tradeoffs: readonly TradeoffItem[];
}

export const caseStudies: Record<FlagshipSlug, CaseStudyData> = {
  crucible: {
    slug: "crucible",
    caseNumber: "01",
    nextSlug: "swifttrack",
    problemStatement:
      "AI evaluation and sandboxed workload pipelines fail silently when queues rely on brittle in-memory state, unbounded container privileges, or un-fenced retries after worker crashes.",
    architectureOverview:
      "Crucible replaces external message brokers with a deterministic Go 1.26 orchestrator backed directly by PostgreSQL 16 (raw pgx/v5), hard OCI container confinement via the Docker Engine SDK, epoch-fenced log and SHA-256 artifact persistence, and live Server-Sent Events (SSE) execution telemetry.",
    specificationSummary: [
      {
        label: "RUNTIME",
        value: "Go 1.26 / PostgreSQL 16 / Docker SDK",
      },
      {
        label: "VERIFICATION",
        value: "25 -race Integration + SIGKILL Chaos + E2E",
      },
      {
        label: "DEPLOYMENT",
        value: "4-Service Docker Compose",
      },
    ],
    mediaCaption: "FIG. 01 // CRUCIBLE DAG & MVCC ENGINE SCHEMATIC",
    mediaAlt:
      "Crucible distributed DAG evaluation engine live runtime capture and schematic",
    pipelineTitle: "EXECUTION PIPELINE // 05 VERIFIED STAGES",
    stages: [
      {
        step: "01",
        title: "DAG Validation",
        filePaths: ["internal/domain/validate.go"],
        mechanism:
          "Ingress runs execute Kahn's topological sort across task dependencies while enforcing explicit memory, CPU, timeout, and payload bounds prior to database insertion.",
        invariant:
          "Cyclic graphs and malformed resource envelopes are rejected deterministically at admission time before a single row enters PostgreSQL.",
      },
      {
        step: "02",
        title: "MVCC Lease Dispatch",
        filePaths: ["internal/store/dispatch.go"],
        mechanism:
          "Workers wake on PostgreSQL LISTEN/NOTIFY signals and claim ready DAG tasks using FOR UPDATE SKIP LOCKED scoped by a partial dispatch index, incrementing monotonic lease epochs.",
        invariant:
          "Zero duplicate task claims or lock contention across concurrent workers—achieving 847.6 tasks/s at concurrency c=16 with 0 deadlocks.",
      },
      {
        step: "03",
        title: "Hardened OCI Sandbox",
        filePaths: ["internal/sandbox/docker.go"],
        mechanism:
          "Each leased task launches inside an isolated OCI container via the Docker Engine SDK with MemorySwap=Memory, PidsLimit, NetworkMode: none, ReadonlyRootfs, and a 256KiB NUL-sanitized BoundedLogSink.",
        invariant:
          "Untrusted eval payloads cannot fork-bomb, exfiltrate over host networking, mutate container root filesystems, or exhaust worker RAM via stdout floods.",
      },
      {
        step: "04",
        title: "Epoch-Fenced Logs & 64KiB SHA-256 Artifacts",
        filePaths: ["internal/store/logs.go", "internal/store/artifacts.go"],
        mechanism:
          "Streaming log chunks validate active worker ownership via a FOR SHARE lease CTE while scanning stdout for __CRUCIBLE_ARTIFACT__= payloads capped at 64KiB with SHA-256 verification. Commits follow a strict top-down runs -> tasks -> task_artifacts lock hierarchy.",
        invariant:
          "Top-down lock ordering eliminates SQLSTATE 40P01 deadlocks and guarantees stale workers cannot mutate task logs or artifacts after lease expiry.",
      },
      {
        step: "05",
        title: "SIGKILL Reaper & Surgical DLQ Replay",
        filePaths: ["internal/store/reaper.go", "internal/store/replay.go"],
        mechanism:
          "The reaper sweeps expired leases using monotonic lease_epoch fencing, executes worker-scoped CleanupOrphans on stale containers, and drives downstream WITH RECURSIVE dependency cascades and surgical DLQ replay.",
        invariant:
          "Hard SIGKILL worker crashes are reaped in 1691.9 ms (12/12 tasks recovered, 0 orphan containers) without split-brain completions.",
      },
    ],
    benchmarkGroups: [
      {
        id: "crucible-scheduler-wait",
        title: "Scheduler Queue Wait p50 Across Concurrency",
        subtitle: "63x latency drop from serial dispatch to concurrent leasing",
        scaleNote: "LOWER IS FASTER (MS) · PEAK 847.6 TASKS/S AT C=16 (0 DUPES / 0 DEADLOCKS)",
        items: [
          {
            id: "c1",
            label: "c = 1 worker",
            valueDisplay: "1556.6 ms",
            numericValue: 1556.6,
            ratioPercent: 100,
            note: "Baseline sequential queue wait p50",
          },
          {
            id: "c4",
            label: "c = 4 workers",
            valueDisplay: "426.5 ms",
            numericValue: 426.5,
            ratioPercent: 27.4,
            note: "3.65x faster dispatch drain",
          },
          {
            id: "c16",
            label: "c = 16 workers (peak 847.6/s)",
            valueDisplay: "229.8 ms",
            numericValue: 229.8,
            ratioPercent: 14.8,
            note: "Peak 847.6 tasks/s sustained · 0 dupes/deadlocks",
            highlight: true,
          },
          {
            id: "c32",
            label: "c = 32 workers",
            valueDisplay: "24.7 ms",
            numericValue: 24.7,
            ratioPercent: 4,
            note: "63x queue wait drop vs c=1",
            highlight: true,
          },
        ],
      },
      {
        id: "crucible-cold-start",
        title: "OCI Cold-Start p50 vs Scheduler Wait",
        subtitle: "Container creation dominates execution time compared to MVCC dispatch",
        scaleNote: "LATENCY COMPARISON (MS) · C=1 COLD-START P50 VS C=8 PEAK THROUGHPUT",
        items: [
          {
            id: "sched-wait",
            label: "Scheduler Dispatch Wait (c=32)",
            valueDisplay: "24.7 ms",
            numericValue: 24.7,
            ratioPercent: 9,
            note: "PostgreSQL 16 MVCC lease overhead",
            highlight: true,
          },
          {
            id: "alpine-cold",
            label: "alpine:3.20 Cold-Start (c=1 p50)",
            valueDisplay: "194.8 ms",
            numericValue: 194.8,
            ratioPercent: 71,
            note: "Peak 17.6 containers/s at c=8 (0 leftovers)",
          },
          {
            id: "python-cold",
            label: "python:3.12-alpine Cold-Start (c=1 p50)",
            valueDisplay: "274.3 ms",
            numericValue: 274.3,
            ratioPercent: 100,
            note: "Peak 13.5 containers/s at c=8 (0 leftovers)",
          },
        ],
      },
    ],
    supplementaryTelemetry: [
      {
        label: "CHAOS SIGKILL REAP TIME",
        value: "1691.9 ms",
        detail: "Measured vs 1500ms lease + 250ms reaper interval",
      },
      {
        label: "EPOCH & TASK RECOVERY",
        value: "12/12 RECOVERED",
        detail: "max_observed_epoch=3 · 0 orphan containers",
      },
      {
        label: "CRUCIBLE-API IMAGE",
        value: "19 MB",
        detail: "Minimal non-root multi-stage binary container",
      },
      {
        label: "CRUCIBLE-WORKER IMAGE",
        value: "19.8 MB",
        detail: "Isolated worker binary with Docker Engine SDK",
      },
    ],
    tradeoffsHeading: "GUARANTEES, THREAT MODEL & 100X SCALING",
    tradeoffs: [
      {
        id: "crucible-at-least-once",
        category: "EXECUTION SEMANTICS",
        title: "At-Least-Once Execution vs Epoch-Fenced Commits",
        detail:
          "PostgreSQL task state transitions, log appends, and 64KiB SHA-256 artifact writes are strictly epoch-fenced (exactly-once commit visibility). Container execution itself remains at-least-once across SIGKILL crashes, so external API side effects inside eval payloads require idempotency keys.",
      },
      {
        id: "crucible-durability",
        category: "STORAGE DURABILITY",
        title: "Single-Node synchronous_commit=on vs Multi-Region Quorum",
        detail:
          "Relies on single-node PostgreSQL 16 with synchronous_commit=on for ACID lease durability without distributed consensus coordination overhead. Surviving whole-AZ host failure requires synchronous streaming replication or Raft-backed metadata sharding.",
      },
      {
        id: "crucible-isolation",
        category: "THREAT BOUNDARY",
        title: "Sibling /var/run/docker.sock Boundary vs Firecracker MicroVMs",
        detail:
          "Workers orchestrate hardened OCI containers over /var/run/docker.sock (sharing the host Linux kernel). Long-lived docker exec warm pools were deliberately rejected to prevent cross-task filesystem/process residue; high-adversary multi-tenancy swaps Docker SDK for Firecracker microVMs.",
      },
      {
        id: "crucible-100x",
        category: "100X SCALING PATH",
        title: "Scaling Past 847.6 Tasks/s & OCI Cold-Start Floor",
        detail:
          "Pushing beyond 847.6 tasks/s shifts single-row SKIP LOCKED leasing to batch task claiming or NATS/Kafka partition queues, while beating the 194.8–274.3 ms OCI cold-start wall requires pre-warmed Firecracker memory snapshots.",
      },
    ],
  },
  swifttrack: {
    slug: "swifttrack",
    caseNumber: "02",
    nextSlug: "crucible",
    problemStatement:
      "Real-time urban logistics telemetry degrades rapidly when brokers block on synchronous disk flushes, frontend maps re-render entire DOM trees, or spatial proximity queries fall back to O(N) scans.",
    architectureOverview:
      "SwiftTrack unifies a zero-bloat C++17 poll()/WAL telemetry broker, an asynchronous Python physics + SpatialGrid engine, a Node.js edge hydration gateway, and a reactive Leaflet client using DBSCAN surge clustering inside Docker Compose.",
    specificationSummary: [
      {
        label: "RUNTIME",
        value: "C++17 / Python 3.12 / Node 22",
      },
      {
        label: "VERIFICATION",
        value: "Playwright E2E + 3 Isolated Benchmarks",
      },
      {
        label: "DEPLOYMENT",
        value: "4-Service Docker Compose",
      },
    ],
    mediaCaption: "LIVE CAPTURE // SWIFTTRACK TELEMETRY + DBSCAN SURGE CLUSTERING",
    mediaAlt:
      "SwiftTrack live urban logistics simulator showing fleet movement and DBSCAN hotspot clustering",
    pipelineTitle: "TELEMETRY PIPELINE // 05 VERIFIED STAGES",
    stages: [
      {
        step: "01",
        title: "Universal Geolocation & Land/Water Mask",
        filePaths: ["simulation/realistic_sim.py"],
        mechanism:
          "Coordinates pass through Nominatim 5km urban boundary clamping and OSRM /nearest 250m road snapping backed by an LRUCache(4000) and explicit SnapStatus classification.",
        invariant:
          "Simulated vehicles never drift across oceans or off-network dead zones while avoiding redundant upstream geocoding calls.",
      },
      {
        step: "02",
        title: "Asyncio Physics & SpatialGrid Batching",
        filePaths: ["simulation/realistic_sim.py"],
        mechanism:
          "A single-thread Python asyncio event loop drives shared aiohttp connection pools guarded by a 3-state Half-Open CircuitBreaker and indexes active fleet coordinates inside a 0.01-deg SpatialGrid.",
        invariant:
          "Spatial proximity queries achieve up to 6.61x speedup (5.72x at N=10,000) without stalling the simulation loop on transient OSRM timeouts.",
      },
      {
        step: "03",
        title: "C++17 Non-Blocking Broker & Double-Buffered WAL",
        filePaths: ["backend/main.cpp", "backend/KVStore.cpp"],
        mechanism:
          "Multiplexes sockets via poll() with O_NONBLOCK, newline-delimited frame parsing, MSG_NOSIGNAL write safety, SIGTERM graceful drain, and disk_mtx-serialized double-buffered WAL compaction.",
        invariant:
          "Sustains 39,229 ops/s across 20 concurrent publishers at 1.926 ms p99 inside an 8.96 MB peak RSS memory ceiling with zero compaction stalls.",
      },
      {
        step: "04",
        title: "Node.js Edge Hydration & Pub/Sub Fan-Out",
        filePaths: ["gateway/server.js"],
        mechanism:
          "Maintains a persistent SUBSCRIBE TCP socket to the C++ broker, hydrates new browser tabs instantaneously from localStateCache via SYNC snapshots, fans out SET deltas, and coordinates end-to-end RESET.",
        invariant:
          "Initial dashboard state hydrates 1,001 keys (28.2 KB) in 1.525 ms while fanning out 229,256 WebSocket frames/s across 25 clients.",
      },
      {
        step: "05",
        title: "Reactive Delta UI & DBSCAN Surge Clustering",
        filePaths: ["frontend/index.html"],
        mechanism:
          "Applies incoming telemetry deltas directly to marker state, computes continuous angular rotation using cumulative headingAnchor unwrapping, runs scikit-learn DBSCAN (eps=0.012, min_samples=3), and caps log feeds at 50 DOM nodes.",
        invariant:
          "Prevents 360-degree marker spin artifacts and guarantees constant O(1) DOM memory overhead across long-running live sessions.",
      },
    ],
    benchmarkGroups: [
      {
        id: "swifttrack-spatial-speedup",
        title: "SpatialGrid vs Linear Scan Speedup",
        subtitle: "0.01-deg grid partitioning across fleet densities N=50..10,000",
        scaleNote: "SPEEDUP MULTIPLIER (HIGHER IS BETTER) · N=10,000: 196.6 US VS 1099.2 US",
        items: [
          {
            id: "n50",
            label: "N = 50 active orders",
            valueDisplay: "2.72x",
            numericValue: 2.72,
            ratioPercent: 41.1,
            note: "Small-fleet grid overhead baseline",
          },
          {
            id: "n500",
            label: "N = 500 active orders",
            valueDisplay: "5.73x",
            numericValue: 5.73,
            ratioPercent: 86.7,
            note: "Mid-density urban dispatch lookup",
          },
          {
            id: "n2500",
            label: "N = 2,500 active orders",
            valueDisplay: "6.61x",
            numericValue: 6.61,
            ratioPercent: 100,
            note: "Peak SpatialGrid acceleration ratio",
            highlight: true,
          },
          {
            id: "n10000",
            label: "N = 10,000 active orders",
            valueDisplay: "5.72x",
            numericValue: 5.72,
            ratioPercent: 86.5,
            note: "196.6 us SpatialGrid vs 1099.2 us linear scan",
            highlight: true,
          },
        ],
      },
      {
        id: "swifttrack-broker-throughput",
        title: "C++17 Broker & Edge Gateway Throughput",
        subtitle: "Measured poll()/WAL broker scaling and WebSocket delivery",
        scaleNote: "OPERATIONS / FRAMES PER SECOND · 100% PUB/SUB DELIVERY",
        items: [
          {
            id: "pub-1",
            label: "C++ Broker (1 publisher)",
            valueDisplay: "13,497 ops/s",
            numericValue: 13497,
            ratioPercent: 5.9,
            note: "0.259 ms p99 broker latency",
          },
          {
            id: "pub-20",
            label: "C++ Broker (20 publishers)",
            valueDisplay: "39,229 ops/s",
            numericValue: 39229,
            ratioPercent: 17.1,
            note: "1.926 ms p99 · 8.96 MB peak RSS (~200 WAL compactions)",
            highlight: true,
          },
          {
            id: "ws-fanout",
            label: "Node.js WS Fan-Out (25 clients)",
            valueDisplay: "229,256 frames/s",
            numericValue: 229256,
            ratioPercent: 100,
            note: "109 ms total for 25,000 live frame deliveries",
            highlight: true,
          },
        ],
      },
    ],
    supplementaryTelemetry: [
      {
        label: "BROKER PEAK MEMORY",
        value: "8.96 MB RSS",
        detail: "Sustained across ~200 double-buffered WAL compactions",
      },
      {
        label: "EDGE SYNC HYDRATION",
        value: "1.525 ms",
        detail: "1,001 active keys (28.2 KB) served from localStateCache",
      },
      {
        label: "C++ BROKER IMAGE",
        value: "74.9 MB",
        detail: "Multi-stage compiled C++17 runtime container",
      },
      {
        label: "NGINX FRONTEND IMAGE",
        value: "69.1 MB",
        detail: "Minimal static SPA + reverse-proxy container",
      },
    ],
    tradeoffsHeading: "GUARANTEES, TRADE-OFFS & 100X SCALING",
    tradeoffs: [
      {
        id: "swifttrack-async-wal",
        category: "DURABILITY TRADE-OFF",
        title: "Asynchronous WAL Enqueue vs Synchronous fsync-Before-ACK",
        detail:
          "SET commands reply OK immediately upon in-memory commit and WAL queue enqueue rather than blocking on disk fsync per message—deliberately trading sub-second tail loss risk on hard power-off for 39,229 ops/s telemetry throughput.",
      },
      {
        id: "swifttrack-spatial-ceiling",
        category: "ALGORITHMIC CEILING",
        title: "Fixed 9x9 SpatialGrid Density Ceiling vs H3 / QuadTree",
        detail:
          "Fixed 0.01-deg cell buckets saturate around ~6.6x speedup at high urban densities (5.72x at N=10,000). Uniformly handling sparse suburban and dense downtown clusters requires adaptive QuadTree subdivision or Uber H3 hexagonal indexing.",
      },
      {
        id: "swifttrack-hol-queue",
        category: "FAN-OUT TAIL LATENCY",
        title: "Burst Head-of-Line Queueing in Single-Threaded Node WS",
        detail:
          "While the C++ broker holds 1.93 ms p99 across 20 publishers, extreme fan-out bursts exhibit 103 ms p99 queueing inside Node.js's single-threaded JSON/WebSocket loop—mitigated by worker threads or binary Protobuf/FlatBuffers framing.",
      },
      {
        id: "swifttrack-100x",
        category: "100X SCALING PATH",
        title: "Scaling to 100k Active Riders Across Metro Zones",
        detail:
          "Scaling past single-process limits partitions telemetry topics by city_id across Kafka and Redis Cluster, paired with self-hosted regional OSRM routing instances to eliminate public API rate caps.",
      },
    ],
  },
};

export function getCaseStudyBySlug(slug: FlagshipSlug): CaseStudyData {
  return caseStudies[slug];
}
