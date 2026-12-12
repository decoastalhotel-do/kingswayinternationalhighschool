import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { byFile } from "@/data/school";

const tiles = [
  { file: "e76c81f49c401ba197d6967b", title: "Science Laboratory", text: "Anatomy wall charts, skeleton models and practical benches — science builds a better tomorrow.", span: "sm:col-span-2", ratio: "aspect-[16/9]" },
  { file: "96888210926437a8488e6f6b", title: "Computer Laboratory", text: "Rows of laptops for ICT lessons and free Summer School computer training.", span: "", ratio: "aspect-[16/10]" },
  { file: "10848210a1211e48e604ca9d", title: "Bright Corridors & Classrooms", text: "Airy yellow halls and blue-framed windows throughout the campus.", span: "", ratio: "aspect-[16/10]" },
  { file: "372881f4b7b57be3fcc796ca", title: "Practical Benches", text: "Fully set-up titration stands, glassware and reagents ready for experiments.", span: "", ratio: "aspect-[16/10]" },
  { file: "37548243b7aaf5aba1ae818c", title: "Secured Main Gate", text: "A gated entrance opening onto landscaped grounds — safe and supervised.", span: "", ratio: "aspect-[16/10]" },
  { file: "786c81f48d043e06cbcdc852", title: "Courtyards & Play Space", text: "Generous paved courtyards between classroom blocks for recreation.", span: "sm:col-span-2", ratio: "aspect-[16/9]" },
];

export default function Facilities() {
  return (
    <section id="facilities" className="scroll-mt-32 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Campus & Facilities"
          title="Purpose-built spaces for brighter futures"
          intro="Take a look around Kingsway — laboratories, classrooms, courtyards and the gated entrance our families trust every morning."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <Reveal key={t.file} delay={(i % 2) * 0.08} className={t.span}>
              <figure className="group relative h-full overflow-hidden rounded-[1.5rem] shadow-card ring-1 ring-navy-100">
                <div className={`relative ${t.ratio}`}>
                  <Image
                    src={byFile(t.file).src}
                    alt={byFile(t.file).alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/55 to-transparent p-5 pt-14 text-white">
                  <h3 className="font-serif text-lg font-bold">{t.title}</h3>
                  <p className="mt-1 text-sm text-navy-100">{t.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
