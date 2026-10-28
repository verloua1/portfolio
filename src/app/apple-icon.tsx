import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0b",
          color: "#f2f1ee",
          fontSize: 72,
          fontWeight: 700,
          fontFamily: "monospace",
          lineHeight: 1,
          letterSpacing: "-2px",
        }}
      >
        <span style={{ transform: "translateY(-4px)" }}>LV</span>
      </div>
    ),
    { ...size }
  );
}
