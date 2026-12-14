import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "CreatorKit – free online tools for content creators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #07070d 0%, #100b24 55%, #2e1065 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#fcd34d" }}>
          A product by MZ Digital Marketing
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 140,
            fontWeight: 700,
            color: "#fbbf24",
            marginTop: 20,
          }}
        >
          CreatorKit
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 46,
            color: "#e2e8f0",
            marginTop: 16,
            maxWidth: 940,
          }}
        >
          Free online tools for YouTube, Instagram and TikTok creators
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#94a3b8",
            marginTop: 40,
          }}
        >
          No sign-up required
        </div>
      </div>
    ),
    size
  );
}
