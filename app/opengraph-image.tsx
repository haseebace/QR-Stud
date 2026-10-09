import {
  createSocialImage,
  SOCIAL_IMAGE_SIZE,
} from "@/components/site/social-image";

export const alt =
  "QR Stud free online QR tools for lists, CSV files, and Excel workbooks";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return createSocialImage({
    eyebrow: "FREE ONLINE QR TOOLS",
    title: "Create QR codes from one list.",
    description:
      "Preview a batch, download named PNGs in a ZIP, and keep your data in your browser.",
  });
}
