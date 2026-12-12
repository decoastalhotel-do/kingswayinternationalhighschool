"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { byFile, school } from "@/data/school";

const slides = [
  byFile("37548243b7aaf5aba1ae818c"),
  byFile("ce9c81f499aa040c9c033b8f"),
  byFile("90e082108e766e6b1f71f028"),
  byFile("e76c81f49c401ba197d6967b"),
  byFile("c2d482109cb451a2b612fd67"),
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section id="top" className="relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(247,181,0,0.18),transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pt-16 pb-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pt-24 lg:pb-24">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-gold-300 uppercase"
          >
            Ugbomro-Effurun · Delta State
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-6 font-serif text-4xl leading-[1.08] font-bold sm:text-5xl lg:text-6xl"
          >
            {school.motto.split(" ").slice(0, 2).join(" ")}{" "}
            <span className="text-gold-400">{school.motto.split(" ").slice(2).join(" ")}</span>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg"
          >
            At {school.name}, children grow from Creche through SSS 3 in a safe, supervised campus —
            with certified, caring educators, modern science and computer laboratories, and a proud
            record as a WAEC, NECO, BECE and PRQT exam centre.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#admissions" className="focus-ring rounded-full bg-gold-400 px-7 py-3.5 font-bold text-navy-950 shadow-premium transition hover:bg-gold-300">
              Start Admission
            </a>
            <a href="#summer-school" className="focus-ring rounded-full border border-white/40 px-7 py-3.5 font-bold text-white transition hover:bg-white/10">
              Summer School 9AM–1PM
            </a>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6"
          >
            {[
              ["Creche – SSS 3", "All levels, one campus"],
              ["WAEC · NECO", "BECE & PRQT centre"],
              ["Science + ICT", "Laboratories on site"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-serif text-base font-bold text-gold-300 sm:text-lg">{v}</dd>
                <dd className="mt-1 text-xs text-navy-200">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-premium ring-1 ring-white/20">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.9, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={slides[index].src}
                  alt={slides[index].alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-5 pt-16">
              <p className="text-sm font-medium text-white">{slides[index].alt}</p>
            </div>
          </div>

          <div className="mt-4 flex gap-3 overflow-x-auto pb-1" role="tablist" aria-label="Hero gallery">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show photo ${i + 1}: ${s.alt}`}
                onClick={() => setIndex(i)}
                className={`focus-ring relative h-16 w-24 shrink-0 overflow-hidden rounded-xl transition ${
                  i === index ? "ring-[3px] ring-gold-400" : "opacity-60 ring-1 ring-white/30 hover:opacity-100"
                }`}
              >
                <Image src={s.src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
