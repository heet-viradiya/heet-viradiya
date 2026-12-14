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
          padding: "44px 64px",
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
              gap: 14,
              fontSize: 18,
              color: "#a7b1b8",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 64 64"
              fill="none"
            >
              <rect
                x="1"
                y="1"
                width="62"
                height="62"
                rx="14"
                fill="#14181b"
                stroke="#2b3339"
                strokeWidth="2"
              />
              <circle cx="32" cy="32" r="19" fill="#faf6eb" />
              <rect x="21" y="15" width="2.2" height="34" fill="#14181b" />
              <rect x="40.8" y="15" width="2.2" height="34" fill="#14181b" />
              <path
                d="M 26 19 H 29.2 V 30 H 34.8 V 19 H 38 V 45 H 34.8 V 34 H 29.2 V 45 H 26 Z"
                fill="#14181b"
              />
              <circle
                cx="32"
                cy="32"
                r="20.6"
                stroke="#14181b"
                strokeWidth="3.2"
                fill="none"
              />
              <circle cx="51" cy="20" r="4" fill="#f28b66" />
            </svg>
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
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#f28b66",
            }}
          >
            {PROFILE.role} · Next.js · TypeScript · PostgreSQL · MongoDB
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 960,
              color: "#faf6eb",
            }}
          >
            Full-stack software built for accuracy in production.
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 22,
              lineHeight: 1.4,
              color: "#c7ced2",
              maxWidth: 940,
            }}
          >
            Trading desks, IPO &amp; ASBA command centers, atomic ledgers, academic ERPs, and Generative AI concierge products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              style={{
                display: "flex",
                flexDirection: "column",
                width: 349,
                gap: 4,
                padding: "14px 18px",
                borderRadius: 14,
                backgroundColor: "#1b2126",
                border: "1px solid #2b3339",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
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
                  fontSize: 20,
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
