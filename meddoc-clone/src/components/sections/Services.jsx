import Container from "../common/Container";
import { quickLinks } from "../../data/meddocsLinks";

const services = [
  {
    title: "Open Access Policy",
    desc: "Freely accessible peer-reviewed content for global research communities.",
    href: "https://meddocsonline.org/open-access.html",
  },
  {
    title: "Submit Manuscript",
    desc: "Submit your research article to relevant journals through MedDocs.",
    href: "https://meddocsonline.org/submit-manuscript.html",
  },
  {
    title: "Author Guidelines",
    desc: "Formatting and submission instructions for all authors and contributors.",
    href: "https://meddocsonline.org/instructions-for-author.html",
  },
];

export default function Services() {
  return (
    <section id="indexing" className="pb-16 pt-8 sm:pb-24 sm:pt-14">
      <Container>
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-cyan-700">
            Core Services
          </p>
          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Publishing and Access Services</h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.desc}</p>
            </a>
          ))}
        </div>

        <div id="ebooks" className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-black text-slate-900">E-books and Conferences</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {quickLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div id="conferences" className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-black text-slate-900">Conferences</h3>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            International events for researchers, physicians and industry professionals
            with scientific discussions, keynote sessions and networking.
          </p>
        </div>

        <div id="author-guidelines" className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-black text-slate-900">Author Guidelines</h3>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Manuscript must be original, ethically approved where applicable, and
            formatted with abstract, keywords, references, figures and tables.
          </p>
        </div>

        <div id="submit-manuscript" className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-black text-slate-900">Submit Manuscript</h3>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Send your manuscript to support@meddocsonline.org for editorial screening and review.
          </p>
        </div>
      </Container>
    </section>
  );
}
