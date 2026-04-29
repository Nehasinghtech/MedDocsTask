import Container from "../components/common/Container";

export default function SubmitManuscriptPage() {
  return (
    <section className="py-14 sm:py-18">
      <Container>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">Submit Manuscript</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Submit Your Research</h1>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-600" placeholder="Full Name" />
            <input className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-600" placeholder="Email Address" />
            <input className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-600 sm:col-span-2" placeholder="Manuscript Title" />
            <textarea className="rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-cyan-600 sm:col-span-2" rows="5" placeholder="Abstract / Message" />
          </div>
          <button className="mt-5 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-slate-700">
            Submit Request
          </button>
        </div>
      </Container>
    </section>
  );
}
