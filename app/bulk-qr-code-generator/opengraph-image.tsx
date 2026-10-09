import {
  createSocialImage,
  SOCIAL_IMAGE_SIZE,
} from "@/components/site/social-image";

export const alt =
  "Free bulk QR code generator with private, browser-based ZIP downloads";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return createSocialImage({
    eyebrow: "BULK QR CODE GENERATOR",
    title: "Generate a named QR batch.",
    description:
      "Paste a list or upload CSV and Excel data, then download every PNG in one ZIP.",
  });
}
