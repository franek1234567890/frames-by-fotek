import { ImageResponse } from "next/og";
import { site } from "../lib/site";

export const alt = site.seo.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const domain = new URL(site.url).hostname;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050507",
          color: "#F5F5F7",
          padding: "62px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                width: 46,
                height: 46,
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #3A3A44",
                borderRadius: 4,
                fontSize: 15,
                letterSpacing: "-0.05em",
              }}
            >
              F/F
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 18,
                letterSpacing: "0.1em",
                fontWeight: 600,
              }}
            >
              FRAMES BY FOTEK
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 13,
              letterSpacing: "0.09em",
              color: "#A1A1AA",
            }}
          >
            VIDEO EDITING & CREATIVE CONTENT
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", width: 76, height: 4, background: "#A78BFA" }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 92,
              fontWeight: 600,
              letterSpacing: "-0.055em",
              lineHeight: 1,
            }}
          >
            <div style={{ display: "flex" }}>MAKE EVERY</div>
            <div style={{ display: "flex" }}>FRAME MATTER.</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid #27272F",
            paddingTop: 24,
            fontSize: 15,
            color: "#A1A1AA",
          }}
        >
          <div style={{ display: "flex" }}>{domain}</div>
          <div style={{ display: "flex" }}>
            Reels · Shorts · Video editing · Motion design
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
