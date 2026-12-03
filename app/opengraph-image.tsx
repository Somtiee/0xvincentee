import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Vincent — Full-Stack Developer & AI Product Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#f8f5ef", color: "#241e1a", padding: "65px 76px" }}>
      <div style={{ fontSize: 38, display: "flex" }}>Vincent<span style={{ color: "#8b3c30" }}>.</span></div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 70, letterSpacing: "-3px" }}>I build software</div>
        <div style={{ fontSize: 70, letterSpacing: "-3px", color: "#8b3c30" }}>for real-world problems.</div>
      </div>
      <div style={{ display: "flex", fontSize: 23, color: "#625950" }}>{site.role}</div>
    </div>, size,
  );
}
