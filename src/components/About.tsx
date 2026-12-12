import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { byFile, school } from "@/data/school";

export default function About() {
  return (
    <section id="about" className="scroll-mt-32 bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-premium">
              <Image
                src={byFile("e70c81f480321b6184b69d57").src}
                alt={byFile("e70c81f480321b6184b69d57").alt}
                width={1200}
                height={900}
                sizes="(max-width: 1024px) 100vw, 560px"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-navy-900 px-6 py-5 text-white shadow-premium sm:left-10">
              <p className="font-serif text-xl font-bold text-gold-300">{school.motto}</p>
              <p className="mt-1 text-xs tracking-wide text-navy-200 uppercase">The Kingsway Motto</p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading eyebrow="About Kingsway" title="One campus, from first steps to final exams" />
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                {school.name} brings Creche, Pre-Nursery, Nursery, Basic and Secondary education together
                on a single supervised campus at Ugbomro-Effurun, Delta State. Our aim is simple and
                ambitious: to create a brighter future for every child who walks through our gate.
              </p>
              <p>
                Certified, caring educators guide pupils and students through a balanced programme of
                academics, creativity and physical activity — supported by a science laboratory, a
                computer laboratory and bright classrooms.
              </p>
              <p>
                As a centre for WAEC, NECO, BECE and PRQT, Kingsway prepares learners for the
                examinations that shape the next stage of their education with diligence and confidence.
              </p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Creche to SSS 3 on one campus",
                "WAEC · NECO · BECE · PRQT exam centre",
                "Certified, caring educators",
                "Safe, supervised campus",
                "Science & computer laboratories",
                "Creative & physical activities",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 font-medium text-navy-900 shadow-card ring-1 ring-navy-100">
                  <svg className="mt-0.5 shrink-0 text-gold-600" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
