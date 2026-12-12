"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { images } from "@/data/school";

const categories = ["All", "Campus", "Classroom", "Science", "Students", "Posters & Brand"] as const;

export default function Gallery() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = useMemo(
    () => images.map((im, i) => ({ ...im, index: i })).filter((im) => filter === "All" || im.category === filter),
    [filter]
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setLightbox((cur) => {
        if (cur === null) return cur;
        const pos = visible.findIndex((v) => v.index === cur);
        const next = visible[(pos + dir + visible.length) % visible.length];
        return next ? next.index : cur;
      });
    },
    [visible]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? images[lightbox] : null;

  return (
    <section id="gallery" className="scroll-mt-32 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Photo Gallery"
          title="See Kingsway for yourself"
          intro="Every photograph on this page is from our real campus — classrooms, laboratories, courtyards and the wonderful children who learn here. Click any photo to enlarge it."
        />

        <Reveal className="mt-10">
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter gallery photos">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`focus-ring rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  filter === c ? "bg-navy-900 text-white shadow-card" : "bg-navy-50 text-navy-800 ring-1 ring-navy-100 hover:bg-navy-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="masonry mt-12" aria-live="polite">
          {visible.map((im) => (
            <Reveal key={im.src}>
              <button
                type="button"
                onClick={() => setLightbox(im.index)}
                className="focus-ring group block w-full overflow-hidden rounded-2xl text-left shadow-card ring-1 ring-navy-100"
                aria-label={`Enlarge photo: ${im.alt}`}
              >
                <span className="relative block overflow-hidden">
                  <Image
                    src={im.src}
                    alt={im.alt}
                    width={800}
                    height={600}
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-navy-950/0 transition group-hover:bg-navy-950/25" aria-hidden="true" />
                  <span className="absolute right-3 bottom-3 rounded-full bg-navy-950/80 px-3 py-1 text-[11px] font-bold text-gold-300 opacity-0 transition group-hover:opacity-100">
                    View
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <AnimatePresence>
          {current && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/95 p-4"
              role="dialog"
              aria-modal="true"
              aria-label={current.alt}
              onClick={close}
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close photo viewer"
                className="focus-ring absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-gold-400 hover:text-navy-950"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                aria-label="Previous photo"
                className="focus-ring absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-gold-400 hover:text-navy-950 sm:left-6"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <motion.figure
                key={current.src}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="max-h-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={current.src} alt={current.alt} width={1400} height={1000} sizes="90vw" className="max-h-[78vh] w-auto rounded-2xl object-contain" />
                <figcaption className="mt-4 text-center font-medium text-navy-100">
                  {current.alt} <span className="text-gold-300">· {current.category}</span>
                </figcaption>
              </motion.figure>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                aria-label="Next photo"
                className="focus-ring absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-gold-400 hover:text-navy-950 sm:right-6"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
