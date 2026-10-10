import type { Metadata } from "next";
import { StructuredData } from "@/components/site/structured-data";
import { homepageStructuredData, pageMetadata } from "@/lib/seo";
import { HomePage } from "@/components/pages/home-page";

export const metadata: Metadata = pageMetadata(
  "/",
  "QR Stud – Free Online Tools, No Signup",
  "Create QR codes in bulk from a list, CSV, or Excel file. Preview your batch, download a named ZIP, and keep your data in your browser.",
  {
    path: "/og/qr-stud-bulk-qr-codes.jpg",
    alt: "QR Stud free online QR tools for lists, CSV files, and Excel workbooks",
    width: 1200,
    height: 630,
  },
);

export default function Page() {
  return (
    <>
      <StructuredData data={homepageStructuredData()} />
      <HomePage />
    </>
  );
}
