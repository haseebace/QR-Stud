import type { Metadata } from "next";
import Link from "next/link";
import { Contact, FileText, LockKeyhole, ScanLine } from "lucide-react";
import { VCardWorkspace } from "@/components/vcard/vcard-workspace";
import { Breadcrumbs, GuideCard } from "@/components/content/editorial-page";
import { StructuredData } from "@/components/site/structured-data";
import { articleMetadata, articleStructuredData } from "@/lib/article-seo";
import { ArtworkIcon } from "@/components/ui/artwork-icon";

export const metadata: Metadata = articleMetadata(
  "/bulk-vcard-qr-code-generator",
  "vCard QR Code Generator for One Contact – PNG",
  "Create one vCard QR code from contact fields, preview the payload, test the result, and download a PNG locally in your browser.",
  "2026-10-10",
);

export default function VCardPage() {
  return (
    <main
      id="main-content"
      className="bg-(--surface-canvas) text-(--text-primary)"
    >
      <StructuredData
        data={articleStructuredData({
          path: "/bulk-vcard-qr-code-generator",
          title: "vCard QR Code Generator for One Contact – PNG",
          description:
            "Create one vCard QR code from contact fields and download a PNG locally in your browser.",
          current: "vCard QR code generator",
          updatedDate: "2026-10-10",
        })}
      />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
        <header className="flex flex-col gap-4">
          <Breadcrumbs current="vCard QR generator" />
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_80px] items-center gap-x-4 gap-y-2 sm:gap-x-6">
            <p className="text-xs leading-4 font-bold text-(--action-primary)">
              CONTACT QR WORKFLOW
            </p>
            <ArtworkIcon
              name="vcard"
              size={80}
              className="col-start-2 row-start-1 sm:row-end-3"
            />
            <h1 className="col-span-2 min-w-0 text-[32px] leading-10 font-bold sm:col-span-1 sm:col-start-1 sm:row-start-2 lg:text-[57px] lg:leading-16">
              vCard QR code generator for one contact
            </h1>
          </div>
          <p className="max-w-[720px] text-base leading-6 text-(--text-secondary)">
            Enter one contact, review the vCard payload, generate a QR code, and
            save a PNG for sharing or printing. All six fields are optional, and
            the image is created in your browser.
          </p>
          <p className="text-sm text-(--text-secondary)">
            Updated <time dateTime="2026-10-10">10 October 2026</time>
          </p>
        </header>
        <div className="flex gap-3 rounded-2xl bg-(--surface-primary) p-4 text-(--action-primary) lg:items-center lg:p-6">
          <LockKeyhole className="size-6 shrink-0" aria-hidden="true" />
          <p className="text-base leading-6">
            <strong>Local processing, public payload.</strong> Contact fields
            stay in the page while the QR image is generated. Nothing is
            automatically uploaded or saved, but anyone who receives the QR
            image can scan it and read the contact details encoded inside.
          </p>
        </div>
        <nav aria-label="vCard page links" className="flex flex-wrap gap-2">
          <a
            href="#workspace"
            className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)"
          >
            Workspace
          </a>
          <a
            href="#fields"
            className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)"
          >
            Fields
          </a>
          <a
            href="#testing"
            className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)"
          >
            Test and print
          </a>
          <a
            href="#questions"
            className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)"
          >
            Questions
          </a>
        </nav>
        <div id="workspace">
          <VCardWorkspace />
        </div>
        <section id="fields" className="flex flex-col gap-6">
          <h2 className="text-[32px] leading-10 font-bold">
            What each contact field does
          </h2>
          <div className="grid gap-4 lg:grid-cols-3">
            <GuideCard
              icon={Contact}
              title="Name and organization"
              description="First name and last name create the vCard display and structured name fields. Organization is included only when entered."
              href="#workspace"
              label="Edit contact"
            />
            <GuideCard
              icon={ScanLine}
              title="Phone, email, and website"
              description="Each reachability field is optional. Values are escaped before they become QR payload text, so punctuation stays part of the contact data."
              href="#workspace"
              label="Edit contact"
            />
            <GuideCard
              icon={FileText}
              title="Review the payload"
              description="The preview shows the vCard text that will be encoded. Check spelling, phone numbers, and links before generating an image."
              href="/privacy"
              label="Read privacy scope"
            />
          </div>
        </section>
        <section id="testing" className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl bg-(--surface-default) p-6 lg:p-8">
            <h2 className="text-[22px] font-bold">Test before sharing</h2>
            <p className="mt-3 text-base leading-6 text-(--text-secondary)">
              Generate the PNG, scan it with the phone or contact app your
              recipients will use, and confirm every populated field. Test a
              printed sample at its final size before ordering cards or labels.
            </p>
          </div>
          <div className="rounded-3xl bg-(--surface-default) p-6 lg:p-8">
            <h2 className="text-[22px] font-bold">Print the PNG carefully</h2>
            <p className="mt-3 text-base leading-6 text-(--text-secondary)">
              PNG is the supported download format. Keep the quiet zone clear,
              use dark foreground on a light background, avoid stretching the
              image, and leave enough physical size for a camera to focus and
              scan.
            </p>
          </div>
        </section>
        <section
          id="questions"
          className="rounded-3xl bg-(--surface-default) p-6 lg:p-8"
        >
          <h2 className="text-[32px] leading-10 font-bold">
            vCard QR questions
          </h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <details className="py-4">
              <summary className="font-bold">
                Is my contact saved or uploaded?
              </summary>
              <p className="pt-3 text-base leading-6 text-(--text-secondary)">
                The fields, vCard serialization, and QR generation run locally.
                The page does not automatically upload or persist your contact.
                Closing or refreshing can discard the form.
              </p>
            </details>
            <details className="py-4">
              <summary className="font-bold">
                Can someone else read the QR code?
              </summary>
              <p className="pt-3 text-base leading-6 text-(--text-secondary)">
                Yes. A vCard QR image contains readable contact data. Share the
                PNG only as broadly as you would share the phone number, email
                address, or website inside it.
              </p>
            </details>
            <details className="py-4">
              <summary className="font-bold">
                Can I upload a CSV or XLSX contact list?
              </summary>
              <p className="pt-3 text-base leading-6 text-(--text-secondary)">
                No. This page supports one contact at a time and does not map
                spreadsheet contact columns or create a contact batch. The{" "}
                <Link
                  href="/bulk-qr-code-generator-from-excel"
                  className="font-bold text-(--action-primary) underline"
                >
                  spreadsheet workflow
                </Link>{" "}
                supports generic QR content instead.
              </p>
            </details>
            <details className="py-4">
              <summary className="font-bold">
                What are the output limits?
              </summary>
              <p className="pt-3 text-base leading-6 text-(--text-secondary)">
                The current output is one QR code as a PNG, with size, margin,
                correction, and colour controls. SVG, logos, captions, label
                sheets, and bulk vCard mapping are not available on this page.
              </p>
            </details>
          </div>
        </section>
      </div>
    </main>
  );
}
