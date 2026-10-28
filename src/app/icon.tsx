import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 6,
          color: "#f2f1ee",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "monospace",
          lineHeight: 1,
          letterSpacing: "-0.5px",
        }}
      >
        <span style={{ transform: "translateY(-1px)" }}>LV</span>
      </div>
    ),
    { ...size }
  );
}
