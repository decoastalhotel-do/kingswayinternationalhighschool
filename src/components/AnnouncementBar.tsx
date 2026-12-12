"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { announcements, school } from "@/data/school";

export default function AnnouncementBar() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % announcements.length), 4200);
    return () => clearInterval(id);
  }, [reduce, paused]);

  return (
    <div
      className="bg-navy-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto flex h-10 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <span className="hidden shrink-0 items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-gold-300 uppercase sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-gold-400" aria-hidden="true" />
          Announcements
        </span>
        <div className="relative min-w-0 flex-1 text-center sm:text-left" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="truncate text-[13px] font-medium sm:text-sm"
            >
              {announcements[index]}
            </motion.p>
          </AnimatePresence>
        </div>
        <a
          href={school.phoneHref}
          className="focus-ring hidden shrink-0 items-center gap-1.5 rounded text-[13px] font-semibold text-gold-300 hover:text-gold-200 md:flex"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
          {school.phoneDisplay}
        </a>
        <div className="hidden items-center gap-1.5 lg:flex" aria-hidden="true">
          {announcements.map((_, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-gold-400" : "w-1.5 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
