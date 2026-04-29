import Container from "../components/common/Container";
import { journalLinks } from "../data/meddocsLinks";

const extraJournals = [
  "Annals of Anesthesia and Pain Medicine",
  "Annals of Clinical Nutrition",
  "Annals of Dentistry and Oral Health",
  "Annals of Epidemiology and Public Health",
  "Annals of Pediatrics",
  "Annals of Reproductive Medicine",
  "Journal of Community Medicine",
  "Journal of Nephrology and Hypertension",
  "Journal of Psychiatry and Behavioral Sciences",
  "Journal of Tuberculosis",
];

export default function JournalsPage() {
  return (
    <section className="py-14 sm:py-18">
      <Container>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">A to Z Journals</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Professional Medical Journals</h1>
        <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600">
          We are dedicated to publish informative journals covering various areas of science,
          medicine and latest technology with peer-reviewed open access policies.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journalLinks.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-bold text-slate-800 transition hover:border-cyan-300 hover:text-cyan-800"
            >
              {item.title}
            </a>
          ))}
          {extraJournals.map((title) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700">
              {title}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
