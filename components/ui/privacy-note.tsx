import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

export function PrivacyNote({ children = "Your list stays on your device. QR content is processed in your browser and never uploaded." }: { children?: ReactNode }) {
  return <div className="flex items-start gap-3 rounded-[var(--radius-md)] bg-[var(--surface-primary)] p-4 text-[var(--action-primary)]">
    <ShieldCheck className="size-6 shrink-0" aria-hidden="true" /><p className="text-base leading-6">{children}</p>
  </div>;
}
