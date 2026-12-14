import { ImageResponse } from "next/og";

export const alt = "Satvik Roy — Distributed Systems & AI Infrastructure";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#F5F3EE",
          color: "#141413",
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
            border: "2px solid #1E1D1A",
            backgroundColor: "#F5F3EE",
          }}
        >
          {/* Top Spec Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 32px",
              borderBottom: "2px solid #1E1D1A",
              backgroundColor: "#EBE7DF",
              fontSize: "18px",
              letterSpacing: "0.1em",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: "#E84C1E",
                }}
              />
              <span style={{ fontWeight: 700 }}>SPEC // PORTFOLIO DOSSIER</span>
            </div>
            <span style={{ color: "#5A5751" }}>CHENNAI [13.0827° N]</span>
          </div>

          {/* Main Content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "40px 48px",
              gap: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                backgroundColor: "#E84C1E",
                color: "#141413",
                border: "2px solid #1E1D1A",
                padding: "8px 18px",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "0.12em",
              }}
            >
              SYSTEMS & AI INFRASTRUCTURE
            </div>

            <div
              style={{
                fontSize: "84px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.0,
                color: "#141413",
              }}
            >
              SATVIK ROY
            </div>

            <div
              style={{
                fontSize: "34px",
                fontWeight: 600,
                color: "#141413",
                letterSpacing: "0.04em",
              }}
            >
              Crucible · SwiftTrack
            </div>

            <div
              style={{
                fontSize: "20px",
                color: "#5A5751",
                letterSpacing: "0.04em",
              }}
            >
              Go 1.26 · PostgreSQL 16 MVCC · C++17 poll()/WAL · Docker SDK · 514 Solved
            </div>
          </div>

          {/* Bottom Strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 32px",
              borderTop: "2px solid #1E1D1A",
              backgroundColor: "#EBE7DF",
              fontSize: "18px",
              letterSpacing: "0.08em",
            }}
          >
            <span style={{ fontWeight: 700 }}>847.6 TASKS/S · 39.2K OPS/S · 1.69S CHAOS RECOVERY</span>
            <span style={{ fontWeight: 700, color: "#E84C1E" }}>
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
