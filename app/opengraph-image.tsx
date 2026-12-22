import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Raj Gupta — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const display = await readFile(join(process.cwd(), "assets/AntonCondensedAS.ttf"));
const portrait = `data:image/png;base64,${(await readFile(join(process.cwd(), "assets/og-portrait.png"))).toString("base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#dccdb3",
          padding: 22,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#e8dcc8",
            padding: "44px 56px 40px",
            fontFamily: "Display",
            textTransform: "uppercase",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={portrait}
            alt=""
            width={540}
            height={587}
            style={{ position: "absolute", right: 40, top: 36 }}
          />
          <div style={{ display: "flex", alignItems: "center", fontSize: 54, color: "#1f2a44", lineHeight: 1 }}>
            Hi there, I’m Raj
            <svg width="62" height="51" viewBox="0 0 200 164" style={{ marginLeft: 22 }}>
              <g fill="none" stroke="#1f2a44" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round">
                <path d="M58 36 14 82l44 46" />
                <path d="M118 12 84 152" />
                <path d="M142 36l44 46-44 46" />
              </g>
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column", color: "#1f2a44", lineHeight: 0.86 }}>
            <div style={{ display: "flex", fontSize: 204 }}>Full stack</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: 16, fontSize: 204 }}>
              Developer
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Display", data: display, style: "normal", weight: 400 }] },
  );
}
