import type { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-[var(--radius-xl)] outline outline-1 -outline-offset-1 outline-[var(--border-subtle)] bg-[var(--surface-default)] ${className}`} {...props} />;
}
