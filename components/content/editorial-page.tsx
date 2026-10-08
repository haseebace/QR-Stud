import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Check, Printer, QrCode, ShieldCheck } from "lucide-react";
import { ArtworkIcon, type ArtworkName } from "@/components/ui/artwork-icon";

const border = "outline outline-1 -outline-offset-1 outline-(--border-subtle)";
const body = "text-base leading-6 text-(--text-secondary)";
const title = "text-[22px] leading-7 font-bold text-(--text-primary)";
const heading = "text-[32px] leading-10 font-bold text-(--text-primary)";

export interface ArticleSection {
  id: string;
  title: string;
  children: ReactNode;
}

export function Breadcrumbs({ current, parent }: { current: string; parent?: { label: string; href: string } }) {
  return <nav aria-label="Breadcrumb" className="text-base leading-6 text-(--text-secondary)">
    <ol className="flex min-h-12 flex-wrap items-center gap-x-2">
      <li><Link href="/" className="inline-flex min-h-12 items-center hover:underline">Home</Link></li>
      {parent && <><li aria-hidden="true">/</li><li><Link href={parent.href} className="inline-flex min-h-12 items-center hover:underline">{parent.label}</Link></li></>}
      <li aria-hidden="true">/</li><li aria-current="page">{current}</li>
    </ol>
  </nav>;
}

export function ArticlePage({ eyebrow, artwork, title: pageTitle, description, current, parent, sections, related = [] }: {
  eyebrow?: string; artwork?: ArtworkName; title: string; description: string; current: string; parent?: { label: string; href: string }; sections: ArticleSection[]; related?: { label: string; href: string }[];
}) {
  return <main id="main-content" className="bg-(--surface-canvas) text-(--text-primary)">
    <div className="mx-auto flex w-full max-w-[1024px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
      <header className="flex flex-col gap-4">
        <Breadcrumbs current={current} parent={parent} />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
          {artwork && <ArtworkIcon name={artwork} size={96} />}
          <div className="flex min-w-0 flex-col gap-4">
            {eyebrow && <p className="text-xs leading-4 font-bold text-(--action-primary)">{eyebrow}</p>}
            <h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">{pageTitle}</h1>
          </div>
        </div>
        <p className="max-w-[72ch] text-base leading-6 text-(--text-secondary)">{description}</p>
      </header>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_224px] lg:items-start lg:gap-12">
        <article className="flex min-w-0 flex-col gap-10 lg:gap-12">
          {sections.map(section => <section key={section.id} id={section.id} className="scroll-mt-8 flex flex-col gap-4">
            <h2 className={heading}>{section.title}</h2>
            <div className="flex flex-col gap-4">{section.children}</div>
          </section>)}
          {related.length > 0 && <section className={`flex flex-col gap-4 rounded-3xl ${border} bg-(--surface-default) p-6 lg:p-8`}>
            <h2 className={title}>Keep exploring</h2>
            <div className="grid gap-2 sm:grid-cols-2">{related.map(item => <Link key={item.href} href={item.href} className="flex min-h-12 items-center justify-between gap-2 rounded-2xl bg-(--surface-primary) px-4 py-3 font-bold text-(--action-primary) hover:opacity-80">{item.label}<ArrowUpRight className="size-5 shrink-0" aria-hidden="true" /></Link>)}</div>
          </section>}
        </article>
        <aside className={`hidden rounded-3xl ${border} bg-(--surface-default) p-4 lg:block`} aria-label="On this page">
          <p className="mb-2 text-xs font-bold text-(--action-primary)">ON THIS PAGE</p>
          <nav><ol className="flex flex-col">{sections.map(section => <li key={section.id}><a href={`#${section.id}`} className="flex min-h-12 items-center border-b border-(--border-subtle) py-3 text-sm leading-5 text-(--text-secondary) hover:text-(--action-primary)">{section.title}</a></li>)}</ol></nav>
        </aside>
      </div>
    </div>
  </main>;
}

export function GuideCard({ icon: Icon = QrCode, artwork, title: cardTitle, description, href, label = "Read guide" }: { icon?: typeof QrCode; artwork?: ArtworkName; title: string; description: string; href: string; label?: string }) {
  return <article className={`flex min-w-0 flex-col gap-4 rounded-3xl ${border} bg-(--surface-default) p-6 lg:p-8`}>
    {artwork ? <ArtworkIcon name={artwork} size={80} /> : <Icon className="size-8 text-(--action-primary)" aria-hidden="true" />}
    <h3 className={title}>{cardTitle}</h3>
    <p className={body}>{description}</p>
    <Link href={href} className="mt-auto flex min-h-12 items-center justify-between gap-2 py-3 font-bold text-(--action-primary) hover:underline">{label}<ArrowUpRight className="size-5" aria-hidden="true" /></Link>
  </article>;
}

export function GuideCallout({ children, tone = "primary", icon: Icon = ShieldCheck }: { children: ReactNode; tone?: "primary" | "default"; icon?: typeof ShieldCheck }) {
  return <div className={`flex gap-3 rounded-3xl p-4 lg:gap-4 lg:p-6 ${tone === "primary" ? "bg-(--surface-primary) text-(--action-primary)" : `${border} bg-(--surface-default) text-(--text-secondary)`}`}>
    <Icon className="size-6 shrink-0" aria-hidden="true" /><p className={tone === "primary" ? "text-base leading-6" : body}>{children}</p>
  </div>;
}

export function Checklist({ items }: { items: string[] }) {
  return <ul className={`flex flex-col gap-2 rounded-3xl bg-(--surface-primary) p-4 ${body}`}>{items.map(item => <li key={item} className="flex min-h-12 items-center gap-3"><Check className="size-5 shrink-0 text-(--action-primary)" aria-hidden="true" />{item}</li>)}</ul>;
}

export function GuideStat({ icon: Icon = Printer, label, value }: { icon?: typeof Printer; label: string; value: string }) {
  return <div className={`flex items-center gap-3 rounded-2xl ${border} bg-(--surface-default) p-4`}><Icon className="size-6 shrink-0 text-(--action-primary)" aria-hidden="true" /><div><p className="text-sm text-(--text-secondary)">{label}</p><p className="font-bold">{value}</p></div></div>;
}

export function RelatedLinks({ items }: { items: { label: string; href: string }[] }) {
  return <div className="grid gap-4 sm:grid-cols-2">{items.map(item => <Link key={item.href} href={item.href} className={`flex min-h-12 items-center justify-between rounded-2xl ${border} bg-(--surface-default) px-4 py-3 font-bold text-(--action-primary) hover:bg-(--surface-subtle)`}>{item.label}<ArrowUpRight className="size-5" aria-hidden="true" /></Link>)}</div>;
}
