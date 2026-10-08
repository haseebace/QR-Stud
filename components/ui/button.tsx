import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";

type Variant = "primary" | "secondary";

export function buttonStyles(variant: Variant = "primary") {
  return `inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] px-4 py-3 text-base leading-6 font-bold transition-opacity hover:opacity-90 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--action-primary)] ${variant === "primary" ? "bg-[var(--action-primary)] text-[var(--text-on-primary)]" : "outline outline-1 -outline-offset-1 outline-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-primary)]"}`;
}

export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={`${buttonStyles(variant)} ${className}`} {...props} />;
}

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${buttonStyles(variant)} ${className}`} {...props} />;
}
