import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QR Stud",
    short_name: "QR Stud",
    description:
      "Free, private QR tools for turning lists, CSV files, and Excel workbooks into named QR code images.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    lang: "en",
    background_color: "#f6f5f1",
    theme_color: "#315a4a",
    icons: [
      {
        src: "/icon.png",
        sizes: "128x128",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
