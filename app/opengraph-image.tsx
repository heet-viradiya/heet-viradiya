import { PROFILE } from "@/data/portfolio";
import { SHARE_IMAGE_SIZE, createShareImage } from "@/lib/share-image";

export const alt = `${PROFILE.name}, ${PROFILE.role}`;
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createShareImage({
    heading: "I design and build web apps that make busy work simple.",
    text: "Open to internships, freelance projects and remote work.",
  });
}
