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
          background: "#F1F0D5",
          borderRadius: 36,
          border: "8px solid #202020",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 94,
            fontWeight: 900,
            color: "#202020",
            letterSpacing: -4,
            textShadow: "6px 6px 0 #6845A5",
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
