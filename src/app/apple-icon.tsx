import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F7F6F2",
          borderRadius: 36,
          border: "8px solid #16171A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 94,
            fontWeight: 800,
            color: "#16171A",
            letterSpacing: -4,
            textShadow: "-4px 2px 0 rgba(109,40,217,0.35), 4px -2px 0 rgba(14,116,144,0.3)",
            display: "flex",
          }}
        >
          G2
        </div>
      </div>
    ),
    { ...size }
  );
}
