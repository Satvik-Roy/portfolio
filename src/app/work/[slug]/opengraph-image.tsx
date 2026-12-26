import { ImageResponse } from "next/og";
import { flagshipProjects } from "@/data/projects";

export const alt = "Case Study Architecture & Benchmarks — Satvik Roy";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

interface CaseStudyOgSpec {
  readonly badge: string;
  readonly headline: string;
  readonly tagline: string;
  readonly metrics: string;
  readonly stack: string;
  readonly footerLeft: string;
}

const CASE_STUDY_OG_SPECS: Record<string, CaseStudyOgSpec> = {
  crucible: {
    badge: "SYS-01 // CRUCIBLE",
    headline: "CRUCIBLE",
    tagline: "Distributed Sandboxed AI Eval & DAG Execution Engine",
    metrics: "1,026.7 tasks/s · 1.69s SIGKILL Recovery · 19.1 MB API / 19.9 MB Worker",
    stack: "Go 1.26 · PostgreSQL 16 · Docker SDK",
    footerLeft: "CASE STUDY // MVCC LEASE DAG + CHAOS RECOVERY",
  },
  swifttrack: {
    badge: "SYS-02 // SWIFTTRACK",
    headline: "SWIFTTRACK",
    tagline: "Polyglot Real-Time Urban Logistics Simulator",
    metrics: "39.2k ops/s · 1.93 ms p99 · 8.96 MB RSS",
    stack: "C++17 · Python asyncio · Node.js · Docker",
    footerLeft: "CASE STUDY // POLL() WAL BROKER + SPATIALGRID",
  },
};

export function generateStaticParams(): Array<{ slug: string }> {
  return flagshipProjects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec: CaseStudyOgSpec =
    CASE_STUDY_OG_SPECS[slug] ?? {
      badge: "CASE STUDY // SATVIK ROY",
      headline: "SYSTEMS ARCHITECTURE",
      tagline: "Distributed Systems & AI Infrastructure",
      metrics: "Benchmarked Concurrency, Durability & Fault Recovery",
      stack: "Go 1.26 · C++17 · PostgreSQL 16 · Docker",
      footerLeft: "ENGINEERING DOSSIER // CASE STUDY",
    };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#111214",
          color: "#ECEAE4",
          padding: "32px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "1px solid #2E3138",
            backgroundColor: "#111214",
          }}
        >
          {/* Top Spec Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 32px",
              borderBottom: "1px solid #2E3138",
              backgroundColor: "#191B1F",
              fontSize: "18px",
              letterSpacing: "0.1em",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: "#FF5A26",
                }}
              />
              <span style={{ fontWeight: 700, color: "#ECEAE4" }}>
                {spec.footerLeft}
              </span>
            </div>
            <span style={{ color: "#9A9891", fontWeight: 600 }}>SATVIK ROY</span>
          </div>

          {/* Center Architecture Plate */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "36px 48px",
              gap: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                backgroundColor: "#FF5A26",
                color: "#111214",
                border: "1px solid #2E3138",
                padding: "8px 18px",
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "0.12em",
              }}
            >
              {spec.badge}
            </div>

            <div
              style={{
                fontSize: "76px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.0,
                color: "#ECEAE4",
              }}
            >
              {spec.headline}
            </div>

            <div
              style={{
                fontSize: "28px",
                fontWeight: 600,
                color: "#9A9891",
                letterSpacing: "0.01em",
              }}
            >
              {spec.tagline}
            </div>

            <div
              style={{
                display: "flex",
                marginTop: "6px",
                padding: "14px 20px",
                border: "1px solid #2E3138",
                backgroundColor: "#191B1F",
                fontSize: "24px",
                fontWeight: 700,
                color: "#ECEAE4",
                letterSpacing: "0.03em",
              }}
            >
              {spec.metrics}
            </div>
          </div>

          {/* Bottom Stack & Canonical URL */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 32px",
              borderTop: "1px solid #2E3138",
              backgroundColor: "#191B1F",
              fontSize: "19px",
              letterSpacing: "0.06em",
            }}
          >
            <span style={{ fontWeight: 700, color: "#ECEAE4" }}>{spec.stack}</span>
            <span style={{ fontWeight: 700, color: "#FF5A26" }}>
              satvik-roy.vercel.app
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
