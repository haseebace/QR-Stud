"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { motion } from "framer-motion";
import { tactileTransition } from "@/components/ui/motion";

const MotionLink = motion.create(Link);

type Variant = "primary" | "secondary";
type DragHandlerKey =
  | "onDrag"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragExit"
  | "onDragLeave"
  | "onDragOver"
  | "onDragStart"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration";
type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, DragHandlerKey> & {
  variant?: Variant;
};
type ButtonLinkProps = Omit<ComponentProps<typeof Link>, DragHandlerKey> & {
  variant?: Variant;
};

export function buttonStyles(variant: Variant = "primary") {
  return `inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] px-4 py-3 text-base leading-6 font-bold disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--action-primary)] ${variant === "primary" ? "bg-[var(--action-primary)] text-[var(--text-on-primary)]" : "outline outline-1 -outline-offset-1 outline-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-primary)]"}`;
}

export function Button({ variant = "primary", className = "", type = "button", disabled, ...props }: ButtonProps) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={`${buttonStyles(variant)} ${className}`}
      whileHover={disabled ? undefined : { y: -1, scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={tactileTransition}
      {...props}
    />
  );
}

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return (
    <MotionLink
      className={`${buttonStyles(variant)} ${className}`}
      whileHover={{ y: -1, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={tactileTransition}
      {...props}
    />
  );
}
