import type { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-[var(--radius-xl)] bg-[var(--surface-default)] ${className}`} {...props} />;
}
