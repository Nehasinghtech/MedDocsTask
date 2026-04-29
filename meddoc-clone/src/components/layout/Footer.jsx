import Container from "../common/Container";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <Container className="py-8 text-sm text-slate-600">
        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <h4 className="text-base font-extrabold text-slate-900">MedDocsOnline</h4>
            <p className="mt-2 text-sm leading-6">
              Suite 200-A, 401 Ryland St, Reno, NV 89502, United States
            </p>
          </div>
          <div>
            <h4 className="text-base font-extrabold text-slate-900">Contact</h4>
            <a className="mt-2 block hover:text-slate-900" href="mailto:support@meddocsonline.org">
              support@meddocsonline.org
            </a>
            <a className="block hover:text-slate-900" href="tel:+16087186264">
              +1 (608) 718-6264
            </a>
          </div>
          <div className="md:text-right">
            <h4 className="text-base font-extrabold text-slate-900">Quick Links</h4>
            <div className="mt-2 flex items-center gap-4 md:justify-end">
              <a href="#home" className="font-semibold hover:text-slate-900">
                Home
              </a>
              <a href="#journals" className="font-semibold hover:text-slate-900">
                Journals
              </a>
              <a href="#contact" className="font-semibold hover:text-slate-900">
                Contact
              </a>
            </div>
          </div>
        </div>
        <p className="mt-6 border-t border-slate-200 pt-5 text-xs">
          Copyright 2026 MedDocsOnline. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
