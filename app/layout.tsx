import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { MotionConfig } from "framer-motion";
import { SITE_URL } from "@/lib/seo";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "QR Stud – Free, Private QR Tools",
    template: "%s | QR Stud",
  },
  description:
    "Make QR codes from a list, CSV, or Excel file. Free tools, local processing, and no account required.",
};

export const viewport: Viewport = {
  themeColor: "#315a4a",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} font-primary min-h-full antialiased`}
    >
      <body>
        <MotionConfig reducedMotion="user">
          <a
            href="#main-content"
            className="sr-only z-50 rounded-2xl bg-(--action-primary) p-4 text-(--text-on-primary) focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
          >
            Skip to content
          </a>
          <SiteHeader />
          <div className="mx-auto w-full max-w-[1440px]">{children}</div>
          <SiteFooter />
        </MotionConfig>
        <Analytics />
      </body>
    </html>
  );
}
