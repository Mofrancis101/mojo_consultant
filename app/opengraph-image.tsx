import { ImageResponse } from "next/og";
import { site } from "@/site.config";

export const alt = `${site.name}: ${site.tagline.toLowerCase()} for small businesses`;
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
          justifyContent: "space-between",
          background: "#a9cdf5",
          color: "#14264a",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 800 }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 950 }}>
            See your new website before you book it
          </div>
          <div style={{ fontSize: 34, maxWidth: 900 }}>{`${site.tagline} for small businesses.`}</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ background: "#14264a", color: "#fff", borderRadius: 16, padding: "16px 30px", fontSize: 30, fontWeight: 700 }}>
            {site.offer.callIsFree ? "Book a free call" : "Book a call"}
          </div>
          <div style={{ background: "#ff9478", width: 64, height: 64, borderRadius: 32 }} />
        </div>
      </div>
    ),
    size,
  );
}
