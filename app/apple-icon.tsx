import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: "#121310",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontFamily: "Georgia, serif",
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-4px",
            color: "#f3f1eb",
          }}
        >
          HV
          <span style={{ color: "#d8f27a" }}>.</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
