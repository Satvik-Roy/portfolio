"use client";

import React from "react";
import { motion } from "framer-motion";

export function CrucibleSchematicSvg({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 560 214"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Crucible distributed DAG scheduler and Docker sandbox architecture schematic"
    >
      {/* Orthogonal bus lines */}
      <g stroke="var(--border)" strokeWidth="1.25" fill="none">
        <path d="M 122 68 L 195 68" />
        <path d="M 345 68 L 418 68" />
        <path d="M 480 102 L 480 162 L 352 162" />
        <path d="M 205 162 L 138 162" />
        <path d="M 270 102 L 270 132" strokeDasharray="3 3" />
      </g>

      {/* Chaos recovery feedback path */}
      <path
        d="M 270 36 L 270 18 L 480 18 L 480 34"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="4 3"
        fill="none"
      />

      {/* Animated telemetry packet pulses */}
      {!reducedMotion && (
        <>
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 122, cy: 68 }}
            animate={{ cx: [122, 195] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 345, cy: 68 }}
            animate={{ cx: [345, 418] }}
            transition={{ duration: 1.4, delay: 0.3, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 480, cy: 102 }}
            animate={{ cx: [480, 480, 352], cy: [102, 162, 162] }}
            transition={{ duration: 2.1, delay: 0.6, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 205, cy: 162 }}
            animate={{ cx: [205, 138] }}
            transition={{ duration: 1.3, delay: 0.9, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}

      {/* Node 1: DAG Planner */}
      <g transform="translate(20, 36)">
        <rect
          width="102"
          height="64"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N01 // PLANNER
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          DAG ENGINE
        </text>
        <text
          x="10"
          y="53"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          GO 1.26 CORE
        </text>
      </g>

      {/* Node 2: PG16 MVCC Lease */}
      <g transform="translate(195, 36)">
        <rect
          width="150"
          height="66"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N02 // POSTGRES 16
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          MVCC LEASE QUEUE
        </text>
        <text
          x="10"
          y="54"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          EPOCH FENCED DISPATCH
        </text>
      </g>

      {/* Node 3: Docker SDK Sandbox */}
      <g transform="translate(418, 36)">
        <rect
          width="122"
          height="66"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N03 // SANDBOX
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          DOCKER SDK
        </text>
        <text
          x="10"
          y="54"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          19MB MINIMAL IMAGE
        </text>
      </g>

      {/* Node 4: Artifact Handoff */}
      <g transform="translate(205, 132)">
        <rect
          width="147"
          height="60"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="19"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N04 // VERIFICATION
        </text>
        <text
          x="10"
          y="37"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          SHA-256 HANDOFF
        </text>
        <text
          x="10"
          y="51"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          64KiB EPOCH GUARD
        </text>
      </g>

      {/* Node 5: SSE Stream */}
      <g transform="translate(20, 132)">
        <rect
          width="118"
          height="60"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="19"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
          letterSpacing="1"
        >
          N05 // STREAM
        </text>
        <text
          x="10"
          y="37"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          SSE TELEMETRY
        </text>
        <text
          x="10"
          y="51"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          LIVE DAG EVENTS
        </text>
      </g>

      {/* Signal Orange [CALLOUT] Tags */}
      <g transform="translate(300, 6)">
        <rect width="148" height="20" fill="var(--accent)" />
        <text
          x="74"
          y="13.5"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [1.69S SIGKILL RECOVERY]
        </text>
      </g>

      <g transform="translate(195, 108)">
        <rect width="144" height="19" fill="var(--accent)" />
        <text
          x="72"
          y="13"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [847.6 TASKS/S DISPATCH]
        </text>
      </g>

      <path
        d="M 352 184 L 390 184"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="3 2"
        fill="none"
      />

      <g transform="translate(390, 174)">
        <rect width="150" height="20" fill="var(--accent)" />
        <text
          x="75"
          y="13.5"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [SHA-256 64KiB FENCED]
        </text>
      </g>
    </svg>
  );
}

export function SwiftTrackSchematicSvg({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 560 214"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="SwiftTrack C++17 poll WAL broker and geospatial clustering schematic"
    >
      {/* Orthogonal bus lines */}
      <g stroke="var(--border)" strokeWidth="1.25" fill="none">
        <path d="M 116 68 L 176 68" />
        <path d="M 252 102 L 252 142" />
        <path d="M 328 68 L 404 68" />
        <path d="M 472 102 L 472 136" />
        <path d="M 404 168 L 352 168" />
      </g>

      {/* Highlighted spatial bypass path */}
      <path
        d="M 252 36 L 252 18 L 472 18 L 472 34"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="4 3"
        fill="none"
      />

      {!reducedMotion && (
        <>
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 116, cy: 68 }}
            animate={{ cx: [116, 176] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 328, cy: 68 }}
            animate={{ cx: [328, 404] }}
            transition={{ duration: 1.2, delay: 0.25, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 472, cy: 102 }}
            animate={{ cy: [102, 136] }}
            transition={{ duration: 1.0, delay: 0.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            r="3.2"
            fill="var(--accent)"
            initial={{ cx: 404, cy: 168 }}
            animate={{ cx: [404, 352] }}
            transition={{ duration: 1.15, delay: 0.7, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}

      {/* Node 1: Telemetry Probes */}
      <g transform="translate(20, 36)">
        <rect
          width="96"
          height="64"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N01 // INGEST
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          FLEET STREAM
        </text>
        <text
          x="10"
          y="53"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          URBAN PROBES
        </text>
      </g>

      {/* Node 2: C++17 Poll Broker */}
      <g transform="translate(176, 36)">
        <rect
          width="152"
          height="66"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N02 // C++17 CORE
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          POLL() BROKER
        </text>
        <text
          x="10"
          y="54"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          8.96MB PEAK RSS
        </text>
      </g>

      {/* Node 3: WAL Persistence */}
      <g transform="translate(176, 142)">
        <rect
          width="176"
          height="56"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="18"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N03 // DURABILITY + RELAY
        </text>
        <text
          x="10"
          y="36"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          WAL LOG · LEAFLET UI
        </text>
        <text
          x="10"
          y="49"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          NODE.JS LIVE TELEMETRY
        </text>
      </g>

      {/* Node 4: SpatialGrid */}
      <g transform="translate(404, 36)">
        <rect
          width="136"
          height="66"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="20"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N04 // INDEXING
        </text>
        <text
          x="10"
          y="39"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          SPATIALGRID
        </text>
        <text
          x="10"
          y="54"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          6.61X ACCELERATION
        </text>
      </g>

      {/* Node 5: Python asyncio DBSCAN */}
      <g transform="translate(404, 136)">
        <rect
          width="136"
          height="62"
          fill="var(--bg)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="10"
          y="19"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          N05 // ASYNCIO
        </text>
        <text
          x="10"
          y="37"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono)"
        >
          DBSCAN ENGINE
        </text>
        <text
          x="10"
          y="51"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-jetbrains-mono)"
        >
          EPS=0.012 HOTSPOTS
        </text>
      </g>

      {/* Signal Orange [CALLOUT] Tags */}
      <g transform="translate(292, 6)">
        <rect width="142" height="20" fill="var(--accent)" />
        <text
          x="71"
          y="13.5"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [39.2K OPS/S BROKER]
        </text>
      </g>

      <g transform="translate(176, 111)">
        <rect width="142" height="19" fill="var(--accent)" />
        <text
          x="71"
          y="13"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [1.93MS P99 LATENCY]
        </text>
      </g>

      <path
        d="M 156 156 L 176 156"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeDasharray="3 2"
        fill="none"
      />

      <g transform="translate(20, 146)">
        <rect width="136" height="20" fill="var(--accent)" />
        <text
          x="68"
          y="13.5"
          textAnchor="middle"
          fill="var(--accent-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono)"
        >
          [6.61X SPATIALGRID]
        </text>
      </g>
    </svg>
  );
}
