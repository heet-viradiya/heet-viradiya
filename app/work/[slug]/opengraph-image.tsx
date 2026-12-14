import { ImageResponse } from "next/og";
import { PROFILE, PROJECTS, getProjectBySlug } from "@/data/portfolio";

export const alt = `Case Study — ${PROFILE.name}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function CaseStudyOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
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
          <div style={{ display: "flex", fontSize: 20, color: "#f28b66" }}>
            {PROFILE.name} · {PROFILE.role}
          </div>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>
            Selected Engineering Case Studies
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#a7b1b8" }}>
            {PROFILE.domain}
          </div>
        </div>
      ),
      { ...size }
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: project.heroColor,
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
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: project.accentColor,
            }}
          >
            <span>
              Case Study {project.index} · {project.domain}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px 8px 10px",
              borderRadius: 9999,
              border: "1px solid rgba(250, 246, 235, 0.22)",
              backgroundColor: "rgba(250, 246, 235, 0.08)",
              fontSize: 18,
              color: "#faf6eb",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="24" fill="#faf6eb" />
              <rect x="18" y="10" width="3" height="44" fill={project.heroColor} />
              <rect x="43" y="10" width="3" height="44" fill={project.heroColor} />
              <path
                d="M 24 16 H 28.5 V 29.5 H 35.5 V 16 H 40 V 48 H 35.5 V 34.5 H 28.5 V 48 H 24 Z"
                fill={project.heroColor}
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke={project.heroColor}
                strokeWidth="4"
                fill="none"
              />
              <circle cx="54" cy="18" r="5" fill="#f28b66" />
            </svg>
            <span>
              {PROFILE.name} · {PROFILE.domain}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#faf6eb",
            }}
          >
            {project.title}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 32,
              fontWeight: 500,
              color: project.accentColor,
            }}
          >
            {project.subtitle}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.45,
              color: "rgba(250, 246, 235, 0.88)",
              maxWidth: 980,
            }}
          >
            {project.impact}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 24,
            borderTop: "1px solid rgba(250, 246, 235, 0.16)",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            {project.stack.slice(0, 5).map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "7px 14px",
                  borderRadius: 9999,
                  backgroundColor: "rgba(250, 246, 235, 0.1)",
                  border: "1px solid rgba(250, 246, 235, 0.18)",
                  fontSize: 16,
                  color: "#faf6eb",
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: project.accentColor,
            }}
          >
            {project.categoryLabel}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
