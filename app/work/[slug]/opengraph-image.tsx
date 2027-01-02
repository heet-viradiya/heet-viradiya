import { PROFILE, PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { SHARE_IMAGE_SIZE, createShareImage } from "@/lib/share-image";

export const alt = `Project by ${PROFILE.name}`;
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return createShareImage({
    heading: project?.title ?? "Work",
    text: project?.summary ?? PROFILE.domain,
  });
}
