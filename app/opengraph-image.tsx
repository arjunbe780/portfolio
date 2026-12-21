import { ImageResponse } from "next/og";
import { PORTFOLIO_PROFILE } from "./data/portfolio";

export const alt =
  "Arjunan E — Frontend & React Native Developer with 4.5+ years of experience";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#070A12",
          color: "#F1F5F9",
          padding: "72px",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Ambient glows */}
        <div
          style={{
            position: "absolute",
            top: -180,
            left: -120,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(56,189,248,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            right: -80,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(52,211,153,0.28) 0%, rgba(52,211,153,0) 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: 18,
                border: "1px solid rgba(56,189,248,0.45)",
                backgroundColor: "rgba(56,189,248,0.14)",
                color: "#38BDF8",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              AE
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 22px",
                borderRadius: 9999,
                border: "1px solid rgba(52,211,153,0.4)",
                backgroundColor: "rgba(52,211,153,0.12)",
                color: "#34D399",
                fontSize: 20,
                letterSpacing: 1,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 9999,
                  backgroundColor: "#34D399",
                }}
              />
              OPEN TO FRONTEND &amp; MOBILE ROLES
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                fontSize: 92,
                fontWeight: 700,
                letterSpacing: -3,
                lineHeight: 1,
              }}
            >
              {PORTFOLIO_PROFILE.name}
            </div>
            <div style={{ fontSize: 38, fontWeight: 600, color: "#38BDF8" }}>
              {PORTFOLIO_PROFILE.title}
            </div>
            <div style={{ fontSize: 24, color: "#A7B3C6", maxWidth: 900 }}>
              React.js · React Native · Angular · TypeScript · Node.js · Python
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 48,
              borderTop: "1px solid rgba(148,163,184,0.2)",
              paddingTop: 28,
            }}
          >
            {[
              ["4.5+ Yrs", "Experience"],
              ["7", "Production Apps"],
              ["4", "Industries"],
            ].map(([value, label]) => (
              <div key={label} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 34, fontWeight: 700 }}>{value}</div>
                <div style={{ fontSize: 16, color: "#8B98AE", letterSpacing: 1 }}>
                  {label.toUpperCase()}
                </div>
              </div>
            ))}
            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                fontSize: 18,
                color: "#A7B3C6",
              }}
            >
              {PORTFOLIO_PROFILE.location}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
