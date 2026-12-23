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
          background: "#0B0D12",
          borderRadius: 36,
          border: "4px solid #2F3A55",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.9,
            color: "#F5F6FA",
            letterSpacing: -4,
            textShadow: "-4px 0 #536DFF, 4px 0 #8B5CF6",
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
