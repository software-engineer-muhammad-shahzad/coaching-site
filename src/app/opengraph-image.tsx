import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.brand;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#fffaf2",
          color: "#302820",
        }}
      >
        <div style={{ fontSize: 32, color: "#994229" }}>Life coaching</div>
        <div style={{ fontSize: 76, marginTop: 24 }}>{site.brand}</div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#62554b" }}>
          Support for life transitions and building confidence
        </div>
      </div>
    ),
    size,
  );
}
