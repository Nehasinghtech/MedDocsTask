import Container from "../components/common/Container";

const points = [
  "Manuscript must be original and unpublished.",
  "Include title page, abstract, keywords, and references.",
  "All submissions should follow journal scope and ethical standards.",
  "Figures/tables should be high-quality with proper citations.",
  "Authors must declare conflicts of interest and funding.",
];

export default function AuthorGuidelinesPage() {
  return (
    <section className="py-14 sm:py-18">
      <Container>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">Author Guidelines</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Instructions For Author</h1>
        <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600">
          Please prepare your manuscript according to MedDocs standards to ensure
          smooth peer review and publication workflow.
        </p>
        <div className="mt-8 space-y-3">
          {points.map((point) => (
            <div key={point} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700">
              {point}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
