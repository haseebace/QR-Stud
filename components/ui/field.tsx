import { ChevronDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";

export const inputStyles = "min-h-12 w-full min-w-0 rounded-[var(--radius-md)] outline outline-1 -outline-offset-1 outline-[var(--border-subtle)] bg-[var(--surface-default)] px-4 py-3 text-base leading-6 text-[var(--text-primary)] max-[400px]:pl-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--action-primary)]";

export function SelectField({ label, id, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; id: string }) {
  return <label htmlFor={id} className="flex min-w-0 flex-col gap-2">
    <span className="text-base leading-6 font-bold">{label}</span>
    <span className="relative block">
      <select id={id} className={`${inputStyles} appearance-none pr-10`} {...props}>{children}</select>
      <ChevronDown className="pointer-events-none absolute top-3 right-4 size-6 text-[var(--text-secondary)]" aria-hidden="true" />
    </span>
  </label>;
}
