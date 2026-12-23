import { ImageResponse } from "next/og";

export const alt = "GLITCH 2.0 — Second Edition Hackathon | Institute Innovation Council";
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
          background: "#0B0D12",
          color: "#F5F6FA",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "sans-serif",
          backgroundImage:
            "linear-gradient(to right, rgba(245,246,250,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,246,250,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        {/* Top accent seam */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 120,
            right: 120,
            height: 3,
            background: "linear-gradient(90deg, transparent, #536DFF, #8B5CF6, transparent)",
            display: "flex",
          }}
        />

        {/* Top Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid #2F3A55",
              background: "#111520",
              fontSize: 18,
              letterSpacing: 3,
              color: "#9BA3B4",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#536DFF",
                display: "flex",
              }}
            />
            <span>SECOND EDITION</span>
          </div>

          <div
            style={{
              fontSize: 18,
              letterSpacing: 3,
              color: "#9BA3B4",
              display: "flex",
            }}
          >
            INSTITUTE INNOVATION COUNCIL (IIC)
          </div>
        </div>

        {/* Center Wordmark */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "baseline",
              gap: 28,
            }}
          >
            <div
              style={{
                fontSize: 142,
                fontWeight: 800,
                letterSpacing: -6,
                lineHeight: 0.9,
                color: "#F5F6FA",
                textShadow: "-5px 0 rgba(83,109,255,0.65), 5px 0 rgba(139,92,246,0.55)",
                display: "flex",
              }}
            >
              GLITCH
            </div>
            <div
              style={{
                fontSize: 142,
                fontWeight: 800,
                letterSpacing: -6,
                lineHeight: 0.9,
                color: "#536DFF",
                display: "flex",
              }}
            >
              2.0
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: 1,
              color: "#EEF0F6",
              display: "flex",
            }}
          >
            BREAK THE DEFAULT.
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "1px solid #1F2638",
            fontSize: 18,
            letterSpacing: 2.5,
            color: "#9BA3B4",
          }}
        >
          <span>INNOVATION HACKATHON</span>
          <span style={{ color: "#A78BFA" }}>DATES &amp; VENUE ANNOUNCING SOON</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
