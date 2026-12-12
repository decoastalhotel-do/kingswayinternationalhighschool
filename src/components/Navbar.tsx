"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { logoImage, school } from "@/data/school";

const links = [
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Admissions", href: "#admissions" },
  { label: "Summer School", href: "#summer-school" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-cream/95 backdrop-blur transition-shadow ${
        scrolled ? "border-navy-100 shadow-[0_8px_24px_-12px_rgba(10,28,63,0.25)]" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main">
        <a href="#top" className="focus-ring flex shrink-0 items-center gap-3 rounded-lg">
          <Image src={logoImage} alt="Kingsway International High Schools logo" width={48} height={48} className="h-12 w-12 rounded-full object-cover ring-2 ring-gold-400/70" priority />
          <span className="leading-tight">
            <span className="block font-serif text-lg font-bold text-navy-900 sm:text-xl">Kingsway</span>
            <span className="block text-[10px] font-bold tracking-[0.22em] text-gold-600 uppercase">International High Schools</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="focus-ring rounded-md px-3 py-2 text-sm font-semibold text-navy-800 transition hover:bg-navy-50 hover:text-navy-950">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#admissions"
            className="focus-ring hidden rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white shadow-card transition hover:bg-navy-800 sm:inline-flex"
          >
            Apply Now
          </a>
          <button
            type="button"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg text-navy-900 hover:bg-navy-50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <><path d="M18 6 6 18M6 6l12 12" /></> : <><path d="M4 7h16M4 12h16M4 17h16" /></>}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-navy-100 lg:hidden"
          >
            <ul className="space-y-1 px-4 py-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring block rounded-lg px-4 py-3 font-semibold text-navy-900 hover:bg-navy-50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href={school.whatsapp} target="_blank" rel="noreferrer" className="focus-ring block rounded-full bg-navy-900 px-5 py-3 text-center font-bold text-white">
                  Chat on WhatsApp — {school.phoneDisplay}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
