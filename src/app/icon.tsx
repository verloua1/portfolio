import { ImageResponse } from "next/og";
import { LogoMark } from "@/lib/logo";
export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "transparent" }}>
        <LogoMark size={32} rounded />
      </div>
    ),
    { ...size }
  );
}
