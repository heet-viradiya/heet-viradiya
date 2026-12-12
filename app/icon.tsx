import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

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
          backgroundColor: "#14181b",
          borderRadius: "8px",
          border: "1px solid #2b3339",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            color: "#faf6eb",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "-0.04em",
          }}
        >
          HV
        </div>
        <div
          style={{
            position: "absolute",
            top: 4,
            right: 4,
            width: 5,
            height: 5,
            borderRadius: 9999,
            backgroundColor: "#f28b66",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
