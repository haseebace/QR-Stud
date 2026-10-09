import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | QR Stud" },
  description: "The QR Stud page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[min(560px,calc(100vh-176px))] items-center bg-(--surface-canvas) px-6 py-16 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6 rounded-3xl bg-(--surface-default) p-6 lg:p-12">
        <p className="text-xs leading-4 font-bold text-(--action-primary)">
          QR STUD · 404
        </p>
        <h1 className="text-[32px] leading-10 font-bold text-(--text-primary) lg:text-[57px] lg:leading-16">
          We couldn&apos;t find that page.
        </h1>
        <p className="max-w-[56ch] text-base leading-6 text-(--text-secondary)">
          The link may be out of date or the address may have a typo. Start at
          QR Stud or open the bulk QR code generator to create a new batch.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-(--radius-md) bg-(--action-primary) px-4 py-3 text-base leading-6 font-bold text-(--text-on-primary) hover:opacity-90"
          >
            Go to QR Stud home
          </Link>
          <Link
            href="/bulk-qr-code-generator"
            className="inline-flex min-h-12 items-center justify-center rounded-(--radius-md) outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default) px-4 py-3 text-base leading-6 font-bold text-(--text-primary) hover:bg-(--surface-subtle)"
          >
            Open bulk QR generator
          </Link>
        </div>
      </div>
    </main>
  );
}
