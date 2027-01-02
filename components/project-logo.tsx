import Image from "next/image";
import type { ProjectSlug } from "@/data/portfolio";

export function ProjectLogo({ slug }: { slug: ProjectSlug }) {
  return (
    <Image
      src={`/logos/${slug}.webp`}
      alt=""
      width={144}
      height={144}
      sizes="48px"
      className="mb-4 size-12 rounded-full"
    />
  );
}
