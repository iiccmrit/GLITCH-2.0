import { ImageResponse } from "next/og";

export const alt =
  "GLITCH 2.0 — Second Edition 24-Hour Hackathon | Institute Innovation Council, CMRIT";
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
          background: "#F1F0D5",
          color: "#202020",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "16px solid #202020",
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
              padding: "10px 22px",
              borderRadius: 999,
              border: "3px solid #202020",
              background: "#B6D957",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              color: "#202020",
            }}
          >
            <span>EDITION 02 · 24 HRS</span>
          </div>

          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2,
              color: "#6845A5",
              display: "flex",
            }}
          >
            IIC · CMRIT HYDERABAD
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <div
              style={{
                fontSize: 148,
                fontWeight: 900,
                letterSpacing: -6,
                lineHeight: 0.9,
                color: "#202020",
                textShadow: "6px 6px 0 #6845A5",
                display: "flex",
              }}
            >
              GLITCH
            </div>
            <div
              style={{
                fontSize: 148,
                fontWeight: 900,
                letterSpacing: -6,
                lineHeight: 0.9,
                color: "#FF754B",
                textShadow: "6px 6px 0 #202020",
                display: "flex",
              }}
            >
              2.0
            </div>
          </div>

          <div
            style={{
              marginTop: 26,
              fontSize: 38,
              fontWeight: 800,
              color: "#202020",
              display: "flex",
            }}
          >
            HACK TILL DAWN · 24-HOUR OFFLINE FINALS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "3px solid #202020",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 2,
            color: "#202020",
          }}
        >
          <span>24-HOUR INNOVATION HACKATHON</span>
          <span
            style={{
              background: "#6845A5",
              color: "#FFFDF2",
              padding: "8px 20px",
              borderRadius: 999,
            }}
          >
            REGS: FIRST WEEK OF JAN 2027 · DATES TBA
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
