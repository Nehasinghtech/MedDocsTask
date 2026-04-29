import Container from "../components/common/Container";

const indexingItems = [
  "Publons",
  "Google Scholar",
  "ResearchBib",
  "ISI (International Scientific Indexing)",
  "CrossRef",
  "J Gate",
  "ICMJE",
  "Academia",
  "ResearchGate",
  "NIH/PubMed (Partial indexing)",
  "ORCID ID",
  "ScienceOpen",
];

export default function IndexingPage() {
  return (
    <section className="py-14 sm:py-18">
      <Container>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">Indexing</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Best international medical journals, articles for FREE</h1>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {indexingItems.map((item) => (
            <article key={item} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700">
              {item}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
