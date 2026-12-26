"use client";

import React, { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";

export interface SchematicNodeInfo {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly role: string;
}

export const crucibleSchematicNodes: readonly SchematicNodeInfo[] = [
  {
    id: "n01",
    code: "N01",
    title: "DAG ENGINE",
    subtitle: "GO 1.26 CORE",
    role: "Validates acyclic task topology via Kahn's sort and bounds resource envelopes in internal/domain/validate.go prior to PostgreSQL admission.",
  },
  {
    id: "n02",
    code: "N02",
    title: "MVCC LEASE QUEUE",
    subtitle: "EPOCH FENCED DISPATCH",
    role: "Claims ready tasks via PostgreSQL 16 FOR UPDATE SKIP LOCKED + partial dispatch index + LISTEN/NOTIFY at 1,026.66 tasks/s (c=32) with zero duplicate claims.",
  },
  {
    id: "n03",
    code: "N03",
    title: "DOCKER SANDBOX",
    subtitle: "19.9 MB WORKER IMAGE",
    role: "19.9 MB worker binary executes untrusted eval tasks inside hardened OCI containers (MemorySwap=Memory, PidsLimit, NetworkMode: none, ReadonlyRootfs) via Docker SDK.",
  },
  {
    id: "n04",
    code: "N04",
    title: "SHA-256 HANDOFF",
    subtitle: "64 KiB EPOCH GUARD",
    role: "Extracts __CRUCIBLE_ARTIFACT__= blocks up to 64 KiB with SHA-256 checksums using top-down runs -> tasks -> task_artifacts locking to reject zombie writes.",
  },
  {
    id: "n05",
    code: "N05",
    title: "SSE TELEMETRY",
    subtitle: "LIVE DAG EVENTS",
    role: "Multiplexes real-time task state transitions and 256 KiB NUL-sanitized BoundedLogSink chunks over Server-Sent Events to connected clients.",
  },
];

export const swifttrackSchematicNodes: readonly SchematicNodeInfo[] = [
  {
    id: "n01",
    code: "N01",
    title: "FLEET STREAM",
    subtitle: "URBAN PROBES",
    role: "Clamps incoming coordinates to 5km Nominatim urban envelopes and snaps routes to OSRM /nearest 250m road segments via an LRUCache(4000).",
  },
  {
    id: "n02",
    code: "N02",
    title: "POLL() BROKER",
    subtitle: "8.96 MB PEAK RSS",
    role: "Multiplexes non-blocking TCP sockets via poll() + O_NONBLOCK in C++17, sustaining 39,229 ops/s across 20 concurrent publishers at 1.926 ms p99.",
  },
  {
    id: "n03",
    code: "N03",
    title: "WAL LOG · LEAFLET UI",
    subtitle: "NODE.JS LIVE TELEMETRY",
    role: "Persists double-buffered WAL compactions on disk_mtx while Node.js hydrates 1,001 keys (1.525 ms SYNC) and fans out 229,256 WS frames/s to Leaflet.",
  },
  {
    id: "n04",
    code: "N04",
    title: "SPATIALGRID",
    subtitle: "6.61x ACCELERATION",
    role: "Partitions coordinates into a 0.01-deg SpatialGrid index, delivering up to 6.61x proximity query speedup (5.72x at N=10,000 active orders).",
  },
  {
    id: "n05",
    code: "N05",
    title: "DBSCAN ENGINE",
    subtitle: "EPS=0.012 HOTSPOTS",
    role: "Runs scikit-learn DBSCAN (eps=0.012, min_samples=3) on asynchronous simulation telemetry to surface live urban demand surge clusters.",
  },
];

const crucibleCallouts: readonly string[] = [
  "1.69s SIGKILL RECOVERY",
  "1,026.7 TASKS/S DISPATCH",
  "SHA-256 64 KiB FENCED",
];

const swifttrackCallouts: readonly string[] = [
  "39.2K OPS/S BROKER",
  "1.93 ms P99 LATENCY",
  "6.61x SPATIALGRID",
];

function useSvgAnimationActive(reducedMotion: boolean): {
  svgRef: React.RefObject<SVGSVGElement | null>;
  animateActive: boolean;
} {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [inView, setInView] = useState<boolean>(true);
  const [docVisible, setDocVisible] = useState<boolean>(true);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const node = svgRef.current;
    const observer =
      node && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              setInView(entries.some((entry) => entry.isIntersecting));
            },
            { threshold: 0.05 }
          )
        : null;

    if (observer && node) {
      observer.observe(node);
    }

    const handleVisibility = () => {
      setDocVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reducedMotion]);

  return {
    svgRef,
    animateActive: !reducedMotion && inView && docVisible,
  };
}

interface SchematicProps {
  readonly reducedMotion: boolean;
  readonly activeNodeId?: string | null;
  readonly onNodeHover?: (node: SchematicNodeInfo | null) => void;
  readonly onNodeSelect?: (node: SchematicNodeInfo | null) => void;
}

interface MobileNodeListProps {
  readonly slug: "crucible" | "swifttrack";
  readonly nodes: readonly SchematicNodeInfo[];
  readonly callouts: readonly string[];
  readonly activeNodeId?: string | null;
  readonly onNodeHover?: (node: SchematicNodeInfo | null) => void;
  readonly onNodeSelect?: (node: SchematicNodeInfo | null) => void;
}

function MobileNodeList({
  slug,
  nodes,
  callouts,
  activeNodeId,
  onNodeHover,
  onNodeSelect,
}: MobileNodeListProps) {
  const isInteractive = Boolean(onNodeHover || onNodeSelect);

  return (
    <div
      className="sm:hidden space-y-2.5"
      onMouseLeave={() => onNodeHover?.(null)}
    >
      <ol className="space-y-2" aria-label={`${slug} architecture nodes`}>
        {nodes.map((node) => {
          const isActive = activeNodeId === node.id;
          const baseClasses = `w-full border px-3.5 py-2.5 text-left transition-colors ${
            isActive
              ? "border-accent bg-surface"
              : "border-border bg-bg"
          }`;

          const content = (
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div
                  className={`font-mono text-xs uppercase tracking-[0.06em] ${
                    isActive ? "text-accent-text font-semibold" : "text-muted"
                  }`}
                >
                  {node.code}
                </div>
                <div className="font-mono text-xs sm:text-sm font-semibold text-ink mt-0.5">
                  {node.title}
                </div>
              </div>
              <span className="font-mono text-xs text-muted text-right shrink-0 max-w-[46%]">
                {node.subtitle}
              </span>
            </div>
          );

          return (
            <li key={node.id}>
              {isInteractive ? (
                <button
                  type="button"
                  aria-pressed={isActive}
                  data-testid={`blueprint-node-mobile-${slug}-${node.code.toLowerCase()}`}
                  onMouseEnter={() => onNodeHover?.(node)}
                  onFocus={() => onNodeHover?.(node)}
                  onBlur={() => onNodeHover?.(null)}
                  onClick={() => onNodeSelect?.(node)}
                  className={`${baseClasses} cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-accent`}
                >
                  {content}
                </button>
              ) : (
                <div className={baseClasses}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {callouts.map((label) => (
          <span
            key={label}
            className="inline-block border border-accent bg-surface px-2 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.04em] text-accent-text"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function getInteractiveNodeProps(
  slug: "crucible" | "swifttrack",
  node: SchematicNodeInfo,
  onNodeHover?: (node: SchematicNodeInfo | null) => void,
  onNodeSelect?: (node: SchematicNodeInfo | null) => void
) {
  if (!onNodeHover && !onNodeSelect) {
    return {};
  }

  return {
    tabIndex: 0,
    role: "button" as const,
    "aria-label": `${node.code} ${node.title}: ${node.role}`,
    "data-testid": `blueprint-node-${slug}-${node.code.toLowerCase()}`,
    className: "schematic-node cursor-pointer focus:outline-none",
    onMouseEnter: () => onNodeHover?.(node),
    onMouseLeave: () => onNodeHover?.(null),
    onFocus: () => onNodeHover?.(node),
    onBlur: () => onNodeHover?.(null),
    onClick: () => onNodeSelect?.(node),
    onKeyDown: (event: React.KeyboardEvent<SVGGElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onNodeSelect?.(node);
      }
    },
  };
}

export function CrucibleSchematicSvg({
  reducedMotion,
  activeNodeId,
  onNodeHover,
  onNodeSelect,
}: SchematicProps) {
  const [n01, n02, n03, n04, n05] = crucibleSchematicNodes;
  const { svgRef, animateActive } = useSvgAnimationActive(reducedMotion);

  return (
    <>
      <MobileNodeList
        slug="crucible"
        nodes={crucibleSchematicNodes}
        callouts={crucibleCallouts}
        activeNodeId={activeNodeId}
        onNodeHover={onNodeHover}
        onNodeSelect={onNodeSelect}
      />

      <svg
        ref={svgRef}
        viewBox="0 0 680 264"
        className="hidden sm:block w-full h-auto select-none"
        role="img"
        aria-label="Crucible distributed DAG scheduler and Docker sandbox architecture schematic"
        onMouseLeave={() => onNodeHover?.(null)}
      >
        {/* Orthogonal base bus lines */}
        <g stroke="var(--border)" strokeWidth="1.25" fill="none">
          <path d="M 180 86 L 232 86" />
          <path d="M 432 86 L 484 86" />
          <path d="M 574 124 L 574 210 L 432 210" />
          <path d="M 232 210 L 180 210" />
          <path d="M 332 124 L 332 172" strokeDasharray="3 3" />
        </g>

        {/* Signal Orange animated pulse overlay along orthogonal paths */}
        {animateActive && (
          <g
            stroke="var(--accent)"
            strokeWidth="1.25"
            strokeOpacity="0.6"
            fill="none"
            className="blueprint-signal-line"
          >
            <path d="M 180 86 L 232 86" />
            <path d="M 432 86 L 484 86" />
            <path d="M 574 124 L 574 210 L 432 210" />
            <path d="M 232 210 L 180 210" />
          </g>
        )}

        {/* Chaos recovery feedback path */}
        <path
          d="M 332 48 L 332 18 L 574 18 L 574 46"
          stroke="var(--accent)"
          strokeWidth="1.25"
          strokeDasharray="4 3"
          fill="none"
        />

        {/* Animated telemetry packet pulses */}
        {animateActive && (
          <>
            <m.circle
              r="3.2"
              fill="var(--accent)"
              initial={{ cx: 180, cy: 86 }}
              animate={{ cx: [180, 232] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <m.circle
              r="3.2"
              fill="var(--accent)"
              initial={{ cx: 432, cy: 86 }}
              animate={{ cx: [432, 484] }}
              transition={{ duration: 1.4, delay: 0.3, repeat: Infinity, ease: "linear" }}
            />
            <m.circle
              r="3.2"
              fill="var(--accent)"
              initial={{ cx: 574, cy: 124 }}
              animate={{ cx: [574, 574, 432], cy: [124, 210, 210] }}
              transition={{ duration: 2.1, delay: 0.6, repeat: Infinity, ease: "linear" }}
            />
            <m.circle
              r="3.2"
              fill="var(--accent)"
              initial={{ cx: 232, cy: 210 }}
              animate={{ cx: [232, 180] }}
              transition={{ duration: 1.3, delay: 0.9, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}

        {/* Node 1: DAG Planner */}
        <g
          transform="translate(16, 48)"
          {...getInteractiveNodeProps("crucible", n01, onNodeHover, onNodeSelect)}
        >
          <rect
            width="164"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n01.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n01.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n01.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N01 // PLANNER
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            DAG ENGINE
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            GO 1.26 CORE
          </text>
        </g>

        {/* Node 2: PG16 MVCC Lease */}
        <g
          transform="translate(232, 48)"
          {...getInteractiveNodeProps("crucible", n02, onNodeHover, onNodeSelect)}
        >
          <rect
            width="200"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n02.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n02.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n02.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N02 // POSTGRES 16
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            MVCC LEASE QUEUE
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            EPOCH FENCED DISPATCH
          </text>
        </g>

        {/* Node 3: Docker SDK Sandbox */}
        <g
          transform="translate(484, 48)"
          {...getInteractiveNodeProps("crucible", n03, onNodeHover, onNodeSelect)}
        >
          <rect
            width="180"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n03.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n03.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n03.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N03 // SANDBOX
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            DOCKER SDK
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            19.9 MB WORKER IMAGE
          </text>
        </g>

        {/* Node 4: Artifact Handoff */}
        <g
          transform="translate(232, 172)"
          {...getInteractiveNodeProps("crucible", n04, onNodeHover, onNodeSelect)}
        >
          <rect
            width="200"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n04.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n04.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n04.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N04 // VERIFICATION
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            SHA-256 HANDOFF
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            64 KiB EPOCH GUARD
          </text>
        </g>

        {/* Node 5: SSE Stream */}
        <g
          transform="translate(16, 172)"
          {...getInteractiveNodeProps("crucible", n05, onNodeHover, onNodeSelect)}
        >
          <rect
            width="164"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n05.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n05.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n05.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N05 // STREAM
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            SSE TELEMETRY
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            LIVE DAG EVENTS
          </text>
        </g>

        {/* Outlined Callout Tags (surface + accent stroke + accent-text) */}
        <g transform="translate(366, 6)">
          <rect
            width="192"
            height="24"
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeWidth="1.25"
          />
          <text
            x="96"
            y="16.5"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            1.69s SIGKILL RECOVERY
          </text>
        </g>

        <g transform="translate(228, 136)">
          <rect
            width="208"
            height="24"
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeWidth="1.25"
          />
          <text
            x="104"
            y="16.5"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            1,026.7 TASKS/S DISPATCH
          </text>
        </g>

        <path
          d="M 432 234 L 480 234"
          stroke="var(--accent)"
          strokeWidth="1.25"
          strokeDasharray="3 2"
          fill="none"
        />

        <g transform="translate(480, 222)">
          <rect
            width="184"
            height="24"
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeWidth="1.25"
          />
          <text
            x="92"
            y="16.5"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            SHA-256 64 KiB FENCED
          </text>
        </g>
      </svg>
    </>
  );
}

export function SwiftTrackSchematicSvg({
  reducedMotion,
  activeNodeId,
  onNodeHover,
  onNodeSelect,
}: SchematicProps) {
  const [n01, n02, n03, n04, n05] = swifttrackSchematicNodes;
  const { svgRef, animateActive } = useSvgAnimationActive(reducedMotion);

  return (
    <>
      <MobileNodeList
        slug="swifttrack"
        nodes={swifttrackSchematicNodes}
        callouts={swifttrackCallouts}
        activeNodeId={activeNodeId}
        onNodeHover={onNodeHover}
        onNodeSelect={onNodeSelect}
      />

      <svg
        ref={svgRef}
        viewBox="0 0 680 264"
        className="hidden sm:block w-full h-auto select-none"
        role="img"
        aria-label="SwiftTrack C++17 poll WAL broker and geospatial clustering schematic"
        onMouseLeave={() => onNodeHover?.(null)}
      >
        {/* Orthogonal bus lines */}
        <g stroke="var(--border)" strokeWidth="1.25" fill="none">
          <path d="M 172 86 L 216 86" />
          <path d="M 311 124 L 311 172" />
          <path d="M 406 86 L 478 86" />
          <path d="M 571 124 L 571 172" />
          <path d="M 478 210 L 426 210" />
        </g>

        {/* Signal Orange animated pulse overlay along orthogonal paths */}
        {animateActive && (
          <g
            stroke="var(--accent)"
            strokeWidth="1.25"
            strokeOpacity="0.6"
            fill="none"
            className="blueprint-signal-line"
          >
            <path d="M 172 86 L 216 86" />
            <path d="M 406 86 L 478 86" />
            <path d="M 571 124 L 571 172" />
            <path d="M 478 210 L 426 210" />
          </g>
        )}

        {/* Highlighted spatial bypass path */}
        <path
          d="M 311 48 L 311 18 L 571 18 L 571 46"
          stroke="var(--accent)"
          strokeWidth="1.25"
          strokeDasharray="4 3"
          fill="none"
        />

        {animateActive && (
          <>
            <m.circle
              r="3.2"
              fill="var(--accent)"
              initial={{ cx: 172, cy: 86 }}
              animate={{ cx: [172, 216] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
            />
            <m.circle
              r="3.2"
              fill="var(--accent)"
              initial={{ cx: 406, cy: 86 }}
              animate={{ cx: [406, 478] }}
              transition={{ duration: 1.2, delay: 0.25, repeat: Infinity, ease: "linear" }}
            />
            <m.circle
              r="3.2"
              fill="var(--accent)"
              initial={{ cx: 571, cy: 124 }}
              animate={{ cy: [124, 172] }}
              transition={{ duration: 1.0, delay: 0.5, repeat: Infinity, ease: "linear" }}
            />
            <m.circle
              r="3.2"
              fill="var(--accent)"
              initial={{ cx: 478, cy: 210 }}
              animate={{ cx: [478, 426] }}
              transition={{ duration: 1.15, delay: 0.7, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}

        {/* Node 1: Telemetry Probes */}
        <g
          transform="translate(16, 48)"
          {...getInteractiveNodeProps("swifttrack", n01, onNodeHover, onNodeSelect)}
        >
          <rect
            width="156"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n01.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n01.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n01.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N01 // INGEST
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            FLEET STREAM
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            URBAN PROBES
          </text>
        </g>

        {/* Node 2: C++17 Poll Broker */}
        <g
          transform="translate(216, 48)"
          {...getInteractiveNodeProps("swifttrack", n02, onNodeHover, onNodeSelect)}
        >
          <rect
            width="190"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n02.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n02.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n02.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N02 // C++17 CORE
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            POLL() BROKER
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            8.96 MB PEAK RSS
          </text>
        </g>

        {/* Node 3: WAL Persistence */}
        <g
          transform="translate(212, 172)"
          {...getInteractiveNodeProps("swifttrack", n03, onNodeHover, onNodeSelect)}
        >
          <rect
            width="214"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n03.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n03.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n03.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N03 // DURABILITY + RELAY
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            WAL LOG · LEAFLET UI
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            NODE.JS LIVE TELEMETRY
          </text>
        </g>

        {/* Node 4: SpatialGrid */}
        <g
          transform="translate(478, 48)"
          {...getInteractiveNodeProps("swifttrack", n04, onNodeHover, onNodeSelect)}
        >
          <rect
            width="186"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n04.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n04.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n04.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N04 // INDEXING
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            SPATIALGRID
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            6.61x ACCELERATION
          </text>
        </g>

        {/* Node 5: Python asyncio DBSCAN */}
        <g
          transform="translate(478, 172)"
          {...getInteractiveNodeProps("swifttrack", n05, onNodeHover, onNodeSelect)}
        >
          <rect
            width="186"
            height="76"
            fill="var(--bg)"
            stroke={activeNodeId === n05.id ? "var(--accent)" : "var(--border)"}
            strokeWidth={activeNodeId === n05.id ? "1.75" : "1.25"}
          />
          <text
            x="10"
            y="22"
            fill={activeNodeId === n05.id ? "var(--accent-text)" : "var(--muted)"}
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            N05 // ASYNCIO
          </text>
          <text
            x="10"
            y="44"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            DBSCAN ENGINE
          </text>
          <text
            x="10"
            y="63"
            fill="var(--muted)"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono)"
          >
            EPS=0.012 HOTSPOTS
          </text>
        </g>

        {/* Outlined Callout Tags (surface + accent stroke + accent-text) */}
        <g transform="translate(354, 6)">
          <rect
            width="172"
            height="24"
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeWidth="1.25"
          />
          <text
            x="86"
            y="16.5"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            39.2K OPS/S BROKER
          </text>
        </g>

        <g transform="translate(223, 136)">
          <rect
            width="176"
            height="24"
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeWidth="1.25"
          />
          <text
            x="88"
            y="16.5"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            1.93 ms P99 LATENCY
          </text>
        </g>

        <path
          d="M 172 210 L 212 210"
          stroke="var(--accent)"
          strokeWidth="1.25"
          strokeDasharray="3 2"
          fill="none"
        />

        <g transform="translate(16, 198)">
          <rect
            width="156"
            height="24"
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeWidth="1.25"
          />
          <text
            x="78"
            y="16.5"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono)"
          >
            6.61x SPATIALGRID
          </text>
        </g>
      </svg>
    </>
  );
}
