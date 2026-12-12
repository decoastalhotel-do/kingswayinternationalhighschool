import Image from "next/image";
import Reveal from "./Reveal";
import { school, summerPoster } from "@/data/school";

const points = [
  "Preparatory classes into Pre-Nursery, Nursery 1–3, Basic 1–5, JSS 1–3 and SSS 1–3",
  "Free computer training for registered learners",
  "Certified, caring educators",
  "Safe, supervised campus",
  "Creative & physical activities",
  "Daily 9AM – 1PM",
];

export default function SummerSchool() {
  return (
    <section id="summer-school" className="scroll-mt-32 bg-navy-950 py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <figure className="overflow-hidden rounded-[1.75rem] shadow-premium ring-1 ring-white/20">
            <Image
              src={summerPoster}
              alt="Kingsway Summer School / Preparatory Classes poster — free computer training, 9AM to 1PM"
              width={1000}
              height={1250}
              sizes="(max-width: 1024px) 100vw, 540px"
              className="w-full object-cover"
            />
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs font-bold tracking-[0.24em] text-gold-300 uppercase">Summer School Promo</p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
              Summer School &amp; Preparatory Classes — <span className="text-gold-400">Register Now!</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-100 sm:text-lg">
              Keep learning alive through the holidays. Our Summer School welcomes children into
              Pre-Nursery through SSS 1–3, with free computer training included for every learner.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                  <svg className="mt-0.5 shrink-0 text-gold-300" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>
                  <span className="font-medium">{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={school.whatsapp} target="_blank" rel="noreferrer" className="focus-ring rounded-full bg-gold-400 px-7 py-3.5 font-bold text-navy-950 shadow-premium transition hover:bg-gold-300">
                Register on WhatsApp
              </a>
              <a href={school.phoneHref} className="focus-ring rounded-full border border-white/40 px-7 py-3.5 font-bold transition hover:bg-white/10">
                Call {school.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-sm text-navy-200">1, Kingsway School Lane B/4, FUPRE, Ugbomro-Effurun, Delta State.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
