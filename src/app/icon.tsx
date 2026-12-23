import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FFFFFF",
          borderRadius: 14,
          border: "4px solid #16171A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 800,
            color: "#16171A",
            letterSpacing: -2,
            textShadow: "-2px 1px 0 rgba(109,40,217,0.4), 2px -1px 0 rgba(14,116,144,0.35)",
            display: "flex",
          }}
        >
          G
        </div>
      </div>
    ),
    { ...size }
  );
}
