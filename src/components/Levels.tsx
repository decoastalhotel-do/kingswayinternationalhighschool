import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { byFile } from "@/data/school";

const levels = [
  {
    title: "Creche & Pre-Nursery",
    range: "Early years",
    text: "A warm, secure first introduction to learning — play, song, language and social discovery, lovingly supervised.",
    file: "527481f4bb71f442247cc629",
  },
  {
    title: "Nursery",
    range: "Nursery 1 – 3",
    text: "Foundations in literacy, numeracy and curiosity, built through guided activity and caring routines.",
    file: "fa1882109bce92ade75c6426",
  },
  {
    title: "Basic (Primary)",
    range: "Basic 1 – 5",
    text: "Strong grounding in English, mathematics and the sciences, with computer training woven into everyday learning.",
    file: "b06481f49277421d9dc6e97e",
  },
  {
    title: "Junior Secondary",
    range: "JSS 1 – 3",
    text: "Broad subject exploration, laboratory practicals and structured preparation for BECE and onward study.",
    file: "ae8c821097c3d5402c7e337b",
  },
  {
    title: "Senior Secondary",
    range: "SSS 1 – 3",
    text: "Focused senior schooling with practical science, ICT and dedicated preparation for WAEC and NECO.",
    file: "34a881f4ba8c6fc75782dc32",
  },
  {
    title: "Summer & Preparatory",
    range: "All levels · 9AM–1PM",
    text: "Holiday and bridging classes into Pre-Nursery, Nursery, Basic, JSS and SSS — including free computer training.",
    file: "96888210926437a8488e6f6b",
  },
];

export default function Levels() {
  return (
    <section id="academics" className="scroll-mt-32 bg-navy-950 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Academic Levels"
          title="A pathway from Creche to SSS 3"
          intro="Every stage is designed to prepare the next — one continuous journey on the Kingsway campus, ending at WAEC, NECO, BECE and PRQT."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map((lvl, i) => (
            <Reveal key={lvl.title} delay={(i % 3) * 0.08}>
              <article className="group h-full overflow-hidden rounded-[1.5rem] bg-white shadow-premium ring-1 ring-navy-100 transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={byFile(lvl.file).src}
                    alt={byFile(lvl.file).alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-navy-950">
                    {lvl.range}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-navy-900">{lvl.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-slate-600">{lvl.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
