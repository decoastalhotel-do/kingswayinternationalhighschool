"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { school } from "@/data/school";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [childClass, setChildClass] = useState("Creche");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const buildMessage = () =>
    `Hello Kingsway International High Schools,\nMy name is ${name || "—"}.\nPhone: ${phone || "—"}\nInterested in: ${childClass}\nMessage: ${message || "Please contact me about admissions."}`;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const wa = `${school.whatsapp}?text=${encodeURIComponent(buildMessage())}`;
    window.open(wa, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const inputCls =
    "focus-ring w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-navy-950 placeholder:text-slate-400";

  return (
    <section id="contact" className="scroll-mt-32 bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Visit, call or message Kingsway"
          intro="Questions about admissions, Summer School or examinations? Reach out — we would love to hear from you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-5">
            <Reveal>
              <div className="grid gap-5 sm:grid-cols-2">
                <a href={school.phoneHref} className="focus-ring rounded-[1.25rem] bg-navy-900 p-6 text-white shadow-card transition hover:bg-navy-800">
                  <svg className="text-gold-300" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  <h3 className="mt-3 font-serif text-lg font-bold">Call Us</h3>
                  <p className="mt-1 font-semibold text-gold-300">{school.phoneDisplay}</p>
                </a>
                <a href={school.whatsapp} target="_blank" rel="noreferrer" className="focus-ring rounded-[1.25rem] bg-gold-400 p-6 text-navy-950 shadow-card transition hover:bg-gold-300">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.04 2C6.56 2 2.1 6.45 2.1 11.93c0 1.75.46 3.47 1.33 4.98L2 22l5.24-1.37a9.9 9.9 0 0 0 4.79 1.22h.01c5.48 0 9.93-4.45 9.93-9.93C21.97 6.45 17.52 2 12.04 2z" /></svg>
                  <h3 className="mt-3 font-serif text-lg font-bold">WhatsApp</h3>
                  <p className="mt-1 font-semibold">Chat with admissions</p>
                </a>
                <a href={school.emailHref} className="focus-ring rounded-[1.25rem] bg-white p-6 shadow-card ring-1 ring-navy-100 transition hover:ring-gold-400 sm:col-span-2">
                  <svg className="text-navy-800" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
                  <h3 className="mt-3 font-serif text-lg font-bold text-navy-900">Email</h3>
                  <p className="mt-1 font-semibold break-all text-navy-700">{school.email}</p>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[1.25rem] bg-white p-6 shadow-card ring-1 ring-navy-100">
                <h3 className="font-serif text-lg font-bold text-navy-900">Find Us</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{school.address}</p>
                <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-navy-100">
                  <iframe
                    title="Map showing Kingsway International High Schools location near FUPRE, Ugbomro-Effurun"
                    src={school.mapsEmbed}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Federal+University+of+Petroleum+Resources+FUPRE+Ugbomro+Effurun+Delta+State"
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring mt-4 inline-block rounded-full bg-navy-50 px-5 py-2.5 text-sm font-bold text-navy-900 ring-1 ring-navy-200 hover:bg-navy-100"
                >
                  Open in Google Maps
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <form onSubmit={onSubmit} className="rounded-[1.5rem] bg-white p-7 shadow-premium ring-1 ring-navy-100 sm:p-8" aria-label="Admissions enquiry form">
              <h3 className="font-serif text-2xl font-bold text-navy-900">Send an Enquiry</h3>
              <p className="mt-2 text-slate-600">
                Fill this in and we&apos;ll continue the conversation on WhatsApp — no account needed.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="cf-name" className="mb-1.5 block text-sm font-bold text-navy-900">Your Name</label>
                  <input id="cf-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mrs. Adaeze O." className={inputCls} autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-bold text-navy-900">Phone Number</label>
                  <input id="cf-phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 0803 000 0000" className={inputCls} autoComplete="tel" />
                </div>
                <div>
                  <label htmlFor="cf-class" className="mb-1.5 block text-sm font-bold text-navy-900">I&apos;m Interested In</label>
                  <select id="cf-class" value={childClass} onChange={(e) => setChildClass(e.target.value)} className={inputCls}>
                    {["Creche", "Pre-Nursery", "Nursery", "Basic 1–5", "JSS 1–3", "SSS 1–3", "Summer School", "WAEC / NECO / BECE / PRQT", "Other"].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="cf-message" className="mb-1.5 block text-sm font-bold text-navy-900">Message</label>
                  <textarea id="cf-message" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} placeholder="Tell us how we can help…" className={inputCls} />
                </div>
              </div>

              <button type="submit" className="focus-ring mt-7 w-full rounded-full bg-navy-900 px-7 py-4 font-bold text-white shadow-card transition hover:bg-navy-800">
                Send via WhatsApp
              </button>
              {sent && (
                <p role="status" className="mt-4 rounded-xl bg-gold-100 px-4 py-3 text-center font-semibold text-navy-900">
                  Opening WhatsApp with your message — thank you, {name.split(" ")[0] || "friend"}!
                </p>
              )}
              <p className="mt-4 text-center text-sm text-slate-500">
                Prefer email? Write to{" "}
                <a href={school.emailHref} className="focus-ring rounded font-bold text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-2">
                  {school.email}
                </a>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
