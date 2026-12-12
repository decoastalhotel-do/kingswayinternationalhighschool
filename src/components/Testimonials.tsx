import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const placeholders = [
  { role: "Parent testimonial", note: "Placeholder — a parent's story about choosing Kingsway will appear here." },
  { role: "Student testimonial", note: "Placeholder — a student's voice from SSS or JSS will appear here." },
  { role: "Alumni testimonial", note: "Placeholder — reflections from a Kingsway graduate will appear here." },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-32 bg-navy-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Voices of our Kingsway family"
          intro="We are preparing real stories from our parents, students and alumni. These placeholders show where their voices will live."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {placeholders.map((t, i) => (
            <Reveal key={t.role} delay={i * 0.08}>
              <figure className="h-full rounded-[1.5rem] border-2 border-dashed border-navy-200 bg-white/70 p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-100 font-serif text-2xl font-bold text-navy-400" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="mt-4 leading-relaxed text-slate-500 italic">{t.note}</blockquote>
                <figcaption className="mt-5 border-t border-navy-100 pt-4">
                  <p className="font-bold text-navy-900">{t.role}</p>
                  <p className="text-xs font-bold tracking-[0.18em] text-gold-600 uppercase">Placeholder · Coming soon</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
