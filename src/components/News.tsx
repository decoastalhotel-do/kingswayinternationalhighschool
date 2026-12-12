import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { byFile } from "@/data/school";

const stories = [
  {
    file: "90e082108e766e6b1f71f028",
    tag: "Celebration",
    title: "Our young champions shine",
    text: "Pupils in blue sports kit proudly hold their Champion prints outside the yellow main building — effort celebrated, confidence built.",
  },
  {
    file: "4fc4820ab81ce31f109f124c",
    tag: "Science",
    title: "Titration practicals in the lab",
    text: "Senior students in white coats master burette readings and careful measurement during a hands-on chemistry practical.",
  },
  {
    file: "34a881f4ba8c6fc75782dc32",
    tag: "Examinations",
    title: "WAEC, NECO, BECE & PRQT ready",
    text: "Quiet focus in the examination hall — Kingsway candidates prepare diligently at our accredited exam centre in Ugbomro-Effurun.",
  },
];

export default function News() {
  return (
    <section id="news" className="scroll-mt-32 bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Events & News"
          title="Life at Kingsway"
          intro="Moments from the classroom, the laboratory and the examination hall — the everyday stories behind our motto, Creating A Brighter Future."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {stories.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="group h-full overflow-hidden rounded-[1.5rem] bg-white shadow-card ring-1 ring-navy-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-premium">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={byFile(s.file).src}
                    alt={byFile(s.file).alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-navy-900/90 px-3 py-1 text-xs font-bold text-gold-300">
                    {s.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
