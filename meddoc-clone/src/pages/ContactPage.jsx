import Container from "../components/common/Container";

export default function ContactPage() {
  return (
    <section className="py-14 sm:py-18">
      <Container>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">Contact Us</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">MedDocs Publishers</h1>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-black text-slate-900">Office Address</h3>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              MedDocs Publishers LLC
              <br />
              Suite 200-A, 401 Ryland St,
              <br />
              Reno, NV 89502, United States
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-black text-slate-900">Get In Touch</h3>
            <a href="mailto:support@meddocsonline.org" className="mt-3 block text-sm font-semibold text-cyan-700">
              support@meddocsonline.org
            </a>
            <a href="tel:+16087186264" className="mt-1 block text-sm font-semibold text-cyan-700">
              +1 (608) 718-6264
            </a>
            <a
              href="https://www.meddocsonline.org/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-bold text-slate-800 underline"
            >
              www.meddocsonline.org
            </a>
          </article>
        </div>
      </Container>
    </section>
  );
}
