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
          backgroundColor: "#F4F5F2",
          color: "#0F1419",
          padding: "72px",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -120,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(29,78,216,0.18) 0%, rgba(29,78,216,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -180,
            left: -100,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(5,150,105,0.16) 0%, rgba(5,150,105,0) 70%)",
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
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 60,
                height: 60,
                borderRadius: 16,
                backgroundColor: "#0F1419",
                color: "#34D399",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              AE
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 22px",
                borderRadius: 9999,
                border: "1px solid rgba(15,20,25,0.14)",
                backgroundColor: "rgba(255,255,255,0.75)",
                color: "#0F1419",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 9999,
                  backgroundColor: "#059669",
                }}
              />
              OPEN TO FRONTEND &amp; MOBILE ROLES
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                fontSize: 90,
                fontWeight: 700,
                letterSpacing: -3,
                lineHeight: 0.98,
              }}
            >
              {PORTFOLIO_PROFILE.name}
            </div>
            <div style={{ fontSize: 38, fontWeight: 600, color: "#1D4ED8" }}>
              {PORTFOLIO_PROFILE.title}
            </div>
            <div style={{ fontSize: 24, color: "#52606D", maxWidth: 920 }}>
              React.js · React Native · Angular · TypeScript · Node.js · Python · Laravel
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 48,
              borderTop: "1px solid rgba(15,20,25,0.14)",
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
                <div style={{ fontSize: 15, color: "#52606D", letterSpacing: 1 }}>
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
                color: "#52606D",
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
