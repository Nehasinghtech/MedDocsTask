import Container from "../components/common/Container";

export default function ConferencesPage() {
  return (
    <section className="py-14 sm:py-18">
      <Container>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">Conferences</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">International Medical Conferences</h1>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 leading-7 text-slate-700 sm:p-8">
          <p>
            We organize conferences in various parts of the world to provide a platform for face-to-face discussions on latest advancements.
          </p>
          <p className="mt-4">
            Scientific agendas are structured with support from learned societies, industry leaders, and scholarly associations.
          </p>
          <a
            href="https://meddocsonline.org/conferences.html"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block text-sm font-bold text-cyan-700 hover:text-cyan-900"
          >
            View Conferences on Official Site
          </a>
        </div>
      </Container>
    </section>
  );
}
