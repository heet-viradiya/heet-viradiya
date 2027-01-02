import Image from "next/image";
import type { ProjectImage } from "@/data/portfolio";

/**
 * A project screenshot. On phones, dense app screens are cropped to a close-up
 * (see `phoneFocus`) because the full picture is unreadable at that width.
 */
export function ProjectShot({
  image,
  sizes,
  preload = false,
  className = "",
}: {
  image: ProjectImage;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const crop = image.phoneFocus
    ? "max-sm:aspect-[5/6] max-sm:object-cover"
    : "";

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={2400}
      height={1500}
      sizes={sizes}
      preload={preload}
      style={
        image.phoneFocus
          ? { objectPosition: `${image.phoneFocus} top` }
          : undefined
      }
      className={`block h-auto w-full ${crop} ${className}`}
    />
  );
}
