import Image from "next/image";
import { logoImage, school } from "@/data/school";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="focus-ring flex items-center gap-3 rounded-lg">
              <Image src={logoImage} alt="Kingsway International High Schools logo" width={52} height={52} className="h-[3.25rem] w-[3.25rem] rounded-full object-cover ring-2 ring-gold-400/70" />
              <span className="leading-tight">
                <span className="block font-serif text-xl font-bold text-white">Kingsway</span>
                <span className="block text-[10px] font-bold tracking-[0.22em] text-gold-300 uppercase">International High Schools</span>
              </span>
            </a>
            <p className="mt-5 leading-relaxed">
              {school.motto}. Creche to SSS 3 education in a safe, supervised campus at Ugbomro-Effurun, Delta State.
            </p>
            <p className="mt-4 text-sm text-navy-200">WAEC · NECO · BECE · PRQT Exam Centre</p>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-serif text-lg font-bold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                ["About & Our Aim", "#about"],
                ["Academic Levels", "#academics"],
                ["Why Kingsway", "#why-kingsway"],
                ["Facilities", "#facilities"],
                ["Admissions", "#admissions"],
                ["Summer School", "#summer-school"],
                ["Gallery", "#gallery"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="focus-ring rounded font-medium transition hover:text-gold-300">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-serif text-lg font-bold text-white">Our Levels</h3>
            <ul className="mt-4 space-y-2.5 font-medium">
              {school.levels.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold text-white">Contact</h3>
            <address className="mt-4 space-y-3 leading-relaxed not-italic">
              <p>{school.address}</p>
              <p>
                <a href={school.phoneHref} className="focus-ring rounded font-bold text-gold-300 hover:text-gold-200">{school.phoneDisplay}</a>
              </p>
              <p>
                <a href={school.emailHref} className="focus-ring rounded break-all font-medium hover:text-gold-300">{school.email}</a>
              </p>
              <p>
                <a href={school.whatsapp} target="_blank" rel="noreferrer" className="focus-ring inline-flex rounded-full bg-gold-400 px-5 py-2.5 font-bold text-navy-950 transition hover:bg-gold-300">
                  WhatsApp Us
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-navy-200 sm:flex-row">
          <p>© {year} {school.name}. All rights reserved.</p>
          <p className="font-serif text-gold-300 italic">{school.motto}</p>
        </div>
      </div>
    </footer>
  );
}
