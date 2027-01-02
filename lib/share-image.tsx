import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

/** The picture shown when a page is shared. */
export async function createShareImage({
  heading,
  text,
}: {
  heading: string;
  text: string;
}) {
  const font = await readFile(
    join(process.cwd(), "lib/fonts/bricolage-grotesque-medium.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#000",
          color: "#fff",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 72px 56px 60px",
          }}
        >
          <div style={{ fontSize: 32 }}>{PROFILE.name}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div
              style={{
                fontSize: heading.length > 40 ? 74 : 96,
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
              }}
            >
              {heading}
            </div>
            <div style={{ fontSize: 30, lineHeight: 1.35, maxWidth: 900, color: "#9a9a9a" }}>
              {text}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...SHARE_IMAGE_SIZE,
      fonts: [{ name: "Bricolage Grotesque", data: font, weight: 500 }],
    }
  );
}
