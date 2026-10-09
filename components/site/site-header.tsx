"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { tactileTransition } from "@/components/ui/motion";
import logoArtwork from "@/icons/logo.png";

const links = [
  ["Home", "/"],
  ["Bulk QR generator", "/bulk-qr-code-generator"],
  ["Guides", "/guides"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeMenu = () => {
    if (!open) return;
    setOpen(false);
    setClosing(true);
  };
  const toggleMenu = () => {
    if (open) {
      closeMenu();
      return;
    }
    setClosing(false);
    setOpen(true);
  };

  return <header className="relative w-full after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[var(--border-subtle)]">
    <div className="mx-auto flex min-h-20 w-full max-w-[1440px] items-center justify-between gap-6 px-6 py-4 lg:min-h-24 lg:px-8 lg:py-6">
       <Link href="/" className="flex min-h-12 items-center gap-3 py-2" onClick={closeMenu}>
         <Image
           src={logoArtwork}
           alt=""
           width={48}
           height={48}
           priority
           className="size-12 rounded-2xl object-cover"
         />
         <span className="text-[22px] leading-7 font-bold">QR Stud</span>
       </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
        {links.map(([label, href]) => <Link key={label} href={href} className="flex min-h-12 items-center px-1 py-3 text-[var(--text-secondary)] hover:text-[var(--action-primary)]">{label}</Link>)}
        <ButtonLink href="/bulk-qr-code-generator">Start generating</ButtonLink>
      </nav>
       <motion.button type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={toggleMenu} className="flex size-12 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] lg:hidden" whileTap={{ scale: 0.94 }} transition={tactileTransition}>
         <AnimatePresence initial={false} mode="wait">
           <motion.span key={open ? "close" : "open"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14, ease: "easeOut" }}>
             {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
           </motion.span>
         </AnimatePresence>
       </motion.button>
     </div>
     {(open || closing) && <motion.nav id="mobile-navigation" aria-label="Mobile navigation" aria-hidden={!open} className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-6 pt-2 pb-6 lg:hidden" initial={{ opacity: 0, y: -8 }} animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }} onAnimationComplete={() => { if (!open) setClosing(false); }} transition={{ duration: 0.2, ease: "easeOut" }}>
         {[...links.slice(0, 2), ["From Excel & CSV", "/bulk-qr-code-generator-from-excel"], links[2]].map(([label, href]) => <Link key={label} href={href} onClick={closeMenu} className="flex min-h-12 items-center rounded-2xl border-b border-[var(--border-subtle)] py-3">{label}</Link>)}
         <ButtonLink href="/bulk-qr-code-generator" onClick={closeMenu}>Start generating</ButtonLink>
       </motion.nav>}
   </header>;
}
