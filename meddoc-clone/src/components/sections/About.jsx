import Container from "../common/Container";

export default function About() {
  return (
    <section id="about" className="pb-16 pt-8 sm:pb-24 sm:pt-12">
      <Container>
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
              About Us
            </p>
            <h3 className="mt-2 text-2xl font-black text-slate-900">
              A professional publishing partner for healthcare research
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              We support physicians, researchers and institutions with reliable
              publication workflows and global discoverability.
            </p>
            <a
              href="https://meddocsonline.org/about-us.html"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-bold text-cyan-700 hover:text-cyan-900"
            >
              Read More
            </a>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-black text-slate-900">50+</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">Journal Categories</p>
            <p className="mt-3 text-sm text-slate-600">
              Multi-disciplinary medical and life science coverage.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-black text-slate-900">24/7</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">Author Support</p>
            <p className="mt-3 text-sm text-slate-600">
              Dedicated editorial communication for submission and review.
            </p>
            <a
              href="https://meddocsonline.org/contact-us.html"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-bold text-cyan-700 hover:text-cyan-900"
            >
              Contact Us
            </a>
          </article>
        </div>
      </Container>
    </section>
  );
}
