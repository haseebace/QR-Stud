import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HomePage } from "@/components/pages/home-page";

export const metadata: Metadata = pageMetadata(
  "/",
  "QR Studio — Free, Private QR Code Tools",
  "Turn a list or spreadsheet into a complete batch of QR codes. Explore QR Studio’s free bulk QR generator, Excel and CSV workflow, and practical QR tips.",
);

export default function Page() {
  return <HomePage />;
}
