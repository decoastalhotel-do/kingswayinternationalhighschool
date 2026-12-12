import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const features = [
  {
    title: "Certified, Caring Educators",
    text: "Teachers who know every learner by name and nurture both character and achievement.",
    icon: <path d="M22 10 12 5 2 10l10 5 10-5zM6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 10v6" />,
  },
  {
    title: "Safe, Supervised Campus",
    text: "A gated, supervised environment where children learn, play and grow with peace of mind.",
    icon: <><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="m9 11.5 2 2 4-4.5" /></>,
  },
  {
    title: "WAEC · NECO · BECE · PRQT Centre",
    text: "An accredited examination centre preparing candidates for the milestones that matter.",
    icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h4" /></>,
  },
  {
    title: "Science Builds a Better Tomorrow",
    text: "Hands-on laboratory practicals — from titration to anatomy — that make science click.",
    icon: <><path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3" /><path d="M7 15h10" /></>,
  },
  {
    title: "Computer & ICT Training",
    text: "A dedicated computer laboratory, plus free computer training during Summer School.",
    icon: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  },
  {
    title: "Creative & Physical Activities",
    text: "Sport, creativity and celebration — champions are made here, on and off the field.",
    icon: <><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3.5 9h17M3.5 15h17" /></>,
  },
];

export default function WhyKingsway() {
  return (
    <section id="why-kingsway" className="scroll-mt-32 bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Kingsway"
          title="Why families choose Kingsway"
          intro="The promises on our Summer School poster are the promises of every school day: caring educators, a safe campus, and activities that help children shine."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <article className="h-full rounded-[1.5rem] bg-white p-7 shadow-card ring-1 ring-navy-100 transition duration-300 hover:-translate-y-1 hover:shadow-premium">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-300">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {f.icon}
                  </svg>
                </span>
                <h3 className="mt-5 font-serif text-xl font-bold text-navy-900">{f.title}</h3>
                <p className="mt-2.5 leading-relaxed text-slate-600">{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
