"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ComponentProps } from "react";

const tactileTransition = {
  type: "spring" as const,
  stiffness: 500,
  damping: 30,
  mass: 0.35,
};

const MotionLink = motion.create(Link);
type MotionLinkProps = Omit<
  ComponentProps<typeof Link>,
  | "onDrag"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragExit"
  | "onDragLeave"
  | "onDragOver"
  | "onDragStart"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
>;

export function TactileLink({ children, ...props }: MotionLinkProps) {
  return (
    <MotionLink
      {...props}
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.98 }}
      transition={tactileTransition}
    >
      {children}
    </MotionLink>
  );
}

export { tactileTransition };
