import Container from "../common/Container";
import { topLinks } from "../../data/meddocsLinks";

export default function Navbar() {
  const quickTopLinks = [
    { label: "HOME", href: "#home" },
    { label: "JOURNALS", href: "#journals" },
    { label: "eBOOKS", href: "#ebooks" },
    { label: "CONFERENCES", href: "#conferences" },
  ];

  const socialLinks = ["f", "t", "g+", "in"];

  return (
    <header className="sticky top-0 z-30">
      <div className="border-b border-slate-300 bg-[#f3f3f3]">
        <Container className="flex flex-col justify-between gap-3 py-2 text-sm text-slate-600 lg:flex-row lg:items-center">
          <p>Welcome to MedDocs Publishers</p>
          <div className="flex items-center gap-4">
            {quickTopLinks.map((item) => (
              <a key={item.label} href={item.href} className="font-semibold hover:text-[#178ad4]">
                {item.label}
              </a>
            ))}
            <div className="hidden items-center overflow-hidden rounded border border-slate-300 sm:flex">
              {socialLinks.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="grid h-9 w-9 place-items-center border-l border-slate-300 font-bold text-slate-400 first:border-l-0 hover:bg-slate-100"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <div className="bg-[#efefef] py-4">
        <Container className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <a href="#home" className="leading-none">
            <p className="text-4xl font-black tracking-tight text-[#0e61a7] sm:text-5xl">MEDDOCS</p>
            <p className="text-sm font-semibold text-[#4b5563]">Open Access Publisher</p>
          </a>

          <div className="flex flex-wrap items-center gap-6 lg:gap-10">
            <div className="grid h-12 w-12 place-items-center rounded border border-slate-300 bg-white text-2xl text-[#25d366]">
              <span>◔</span>
            </div>
            <div>
              <p className="text-2xl font-black text-black sm:text-3xl">Whatsapp Number</p>
              <p className="text-xl font-black text-[#1e3a5f] sm:text-2xl">+1 (608) 718-6264</p>
            </div>
            <div>
              <p className="text-2xl font-black text-black sm:text-3xl">EMAIL</p>
              <a href="mailto:support@meddocsonline.org" className="text-xl font-black text-[#1e3a5f] hover:underline sm:text-2xl">
                support@meddocsonline.org
              </a>
            </div>
          </div>
        </Container>
      </div>

      <div className="bg-[#178ad4]">
        <Container className="flex min-h-16 items-center overflow-x-auto">
          <nav className="flex flex-nowrap items-center gap-0 whitespace-nowrap text-white">
            {topLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-6 py-5 text-base font-black uppercase transition hover:bg-[#0f4f84] ${
                  index === 0 ? "bg-[#0f4f84]" : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </Container>
      </div>
    </header>
  );
}
