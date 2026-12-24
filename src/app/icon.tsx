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
          background: "#B6D957",
          borderRadius: 14,
          border: "4px solid #202020",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 900,
            color: "#202020",
            letterSpacing: -2,
            textShadow: "3px 3px 0 #6845A5",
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
