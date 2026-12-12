import { ImageResponse } from "next/og";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export const alt = `${PROFILE.name} — ${PROFILE.role}`;

export const size = {
  width: 1200,
  height: 630,
};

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
          justifyContent: "space-between",
          backgroundColor: "#14181b",
          color: "#faf6eb",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 18,
              color: "#a7b1b8",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 9999,
                backgroundColor: "#f28b66",
              }}
            />
            <span>
              {PROFILE.name} · {PROFILE.location}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 9999,
              border: "1px solid #2b3339",
              backgroundColor: "#1c2227",
              fontSize: 18,
              color: "#faf6eb",
            }}
          >
            {PROFILE.domain}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#f28b66",
            }}
          >
            {PROFILE.role} · Next.js · TypeScript · PostgreSQL
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 980,
              color: "#faf6eb",
            }}
          >
            Full-stack software built for accuracy in production.
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.45,
              color: "#c7ced2",
              maxWidth: 940,
            }}
          >
            {PROFILE.summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
          }}
        >
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                gap: 6,
                padding: "16px 20px",
                borderRadius: 16,
                backgroundColor: "#1b2126",
                border: "1px solid #2b3339",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 14,
                  color: project.accentColor,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                <span>{project.index}</span>
                <span>{project.domain}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#faf6eb",
                }}
              >
                {project.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
