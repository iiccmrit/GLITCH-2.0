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
          background: "#0B0D12",
          borderRadius: 14,
          border: "2px solid #2F3A55",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 800,
            color: "#F5F6FA",
            letterSpacing: -2,
            textShadow: "-2px 0 #536DFF, 2px 0 #8B5CF6",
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
