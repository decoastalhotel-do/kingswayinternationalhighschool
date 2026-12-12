import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { admissionPoster, school } from "@/data/school";

const steps = [
  {
    n: "01",
    title: "Enquire",
    text: "Call or WhatsApp us on 0904 945 4911, email kingswayhighschoolugbomro@gmail.com, or send the contact form below.",
  },
  {
    n: "02",
    title: "Visit the Campus",
    text: "See the classrooms, laboratories and courtyards for yourself at No. 1 Kingsway School Lane, 8/4 FUPRE, Ugbomro-Effurun.",
  },
  {
    n: "03",
    title: "Enrol",
    text: "Complete enrolment for Creche, Pre-Nursery, Nursery, Basic 1–5, JSS 1–3 or SSS 1–3 and join the Kingsway family.",
  },
];

export default function Admissions() {
  return (
    <section id="admissions" className="scroll-mt-32 bg-navy-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Admissions"
          title="Admissions are now open"
          intro="From Creche to SSS 3 — joining Kingsway takes three simple steps."
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <Reveal>
            <ol className="relative space-y-8 border-l-2 border-dashed border-navy-200 pl-8">
              {steps.map((s) => (
                <li key={s.n} className="relative">
                  <span className="absolute -left-[3.35rem] flex h-11 w-11 items-center justify-center rounded-full bg-gold-400 font-serif text-base font-bold text-navy-950 shadow-card ring-4 ring-navy-50">
                    {s.n}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={school.whatsapp} target="_blank" rel="noreferrer" className="focus-ring rounded-full bg-navy-900 px-7 py-3.5 font-bold text-white shadow-card transition hover:bg-navy-800">
                Enquire on WhatsApp
              </a>
              <a href="#contact" className="focus-ring rounded-full bg-white px-7 py-3.5 font-bold text-navy-900 ring-1 ring-navy-200 transition hover:bg-navy-50">
                Use the Contact Form
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <figure className="overflow-hidden rounded-[1.75rem] bg-white p-3 shadow-premium ring-1 ring-navy-100">
              <Image
                src={admissionPoster}
                alt="Kingsway International High Schools admissions poster"
                width={1000}
                height={1250}
                sizes="(max-width: 1024px) 100vw, 520px"
                className="w-full rounded-[1.25rem] object-cover"
              />
              <figcaption className="px-3 py-4 text-center text-sm font-medium text-slate-600">
                Admissions poster — Creche / Pre-Nursery / Nursery / Basic / Secondary
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
