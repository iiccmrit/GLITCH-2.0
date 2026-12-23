import { ImageResponse } from "next/og";

export const alt =
  "GLITCH 2.0 — Second Edition Hackathon | Institute Innovation Council";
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
          background: "#F7F6F2",
          color: "#16171A",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(rgba(22,23,26,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 999,
              border: "2px solid #B8B5AC",
              background: "#FFFFFF",
              fontSize: 18,
              letterSpacing: 2,
              color: "#3D4047",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#6D28D9",
                display: "flex",
              }}
            />
            <span>SECOND EDITION</span>
          </div>

          <div
            style={{
              fontSize: 18,
              letterSpacing: 2,
              color: "#585C65",
              display: "flex",
            }}
          >
            INSTITUTE INNOVATION COUNCIL (IIC)
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <div
              style={{
                fontSize: 148,
                fontWeight: 800,
                letterSpacing: -6,
                lineHeight: 0.9,
                color: "#16171A",
                textShadow:
                  "-5px 3px 0 rgba(109,40,217,0.18), 5px -2px 0 rgba(14,116,144,0.18)",
                display: "flex",
              }}
            >
              GLITCH
            </div>
            <div
              style={{
                fontSize: 148,
                fontWeight: 800,
                letterSpacing: -6,
                lineHeight: 0.9,
                color: "#6D28D9",
                display: "flex",
              }}
            >
              2.0
            </div>
          </div>

          <div
            style={{
              marginTop: 26,
              fontSize: 40,
              fontWeight: 700,
              color: "#16171A",
              display: "flex",
            }}
          >
            Break the default.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "2px solid #D5D3CC",
            fontSize: 18,
            letterSpacing: 2,
            color: "#585C65",
          }}
        >
          <span>INNOVATION HACKATHON</span>
          <span style={{ color: "#0E7490", fontWeight: 700 }}>
            ANNOUNCING SOON
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
