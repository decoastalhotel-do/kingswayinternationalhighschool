import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className={`text-xs font-bold tracking-[0.24em] uppercase ${dark ? "text-gold-300" : "text-gold-600"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : "text-navy-900"}`}>
        {title}
      </h2>
      <span className="mx-auto mt-5 block h-1.5 w-16 rounded-full bg-gold-400" aria-hidden="true" />
      {intro ? (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-navy-100" : "text-slate-600"}`}>{intro}</p>
      ) : null}
    </Reveal>
  );
}
