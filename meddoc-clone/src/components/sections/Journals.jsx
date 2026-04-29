import Container from "../common/Container";
import { journalLinks } from "../../data/meddocsLinks";

export default function Journals() {
  return (
    <section id="journals" className="py-10 sm:py-16">
      <Container>
        <div className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-lg shadow-cyan-100/50 sm:p-10">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">
              Open Access Journals
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              Peer-reviewed publications across medical disciplines
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {journalLinks.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-cyan-300 hover:bg-cyan-50"
              >
                <h3 className="text-sm font-extrabold leading-6 text-slate-800">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-600">
                  Original research, reviews, case reports and clinical insights.
                </p>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
