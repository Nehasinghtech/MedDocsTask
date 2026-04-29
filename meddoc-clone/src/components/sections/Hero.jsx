import Container from "../common/Container";
import heroImage from "../../assets/hero.png";

export default function Hero() {
  const articles = [
    {
      title:
        "Effects of SGLT2 Inhibitor on Neurohormonal Activity and Electrolyte Management",
      journal: "Annals of Cardiology and Vascular Medicine",
      href: "https://meddocsonline.org/annals-of-cardiology-and-vascular-medicine.html",
    },
    {
      title: "A Review of the Gastrointestinal Effects Associated with COVID-19 Infections",
      journal: "Annals of Gastroenterology and the Digestive System",
      href: "https://meddocsonline.org/annals-of-gastroenterology-and-the-digestive-system.html",
    },
    {
      title: "Nanoparticles Mitigate Retinal Pigment Epithelium (RPE) Death",
      journal: "Journal of Nanomedicine",
      href: "https://meddocsonline.org/journal-of-nanomedicine.html",
    },
  ];

  return (
    <section id="home" className="bg-[#0b4471] py-10 sm:py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[40%_60%] lg:items-start">
          <div className="overflow-hidden rounded bg-white/10">
            <img
              src={heroImage}
              alt="MedDocs banner"
              className="h-full min-h-80 w-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-5xl font-black uppercase text-white">Articles</h2>
            <div className="mt-6 space-y-6">
              {articles.map((item, index) => (
                <article key={item.title} className="border-b border-[#2c6b9a] pb-5">
                  <a href={item.href} target="_blank" rel="noreferrer">
                    <h3 className="text-3xl font-black leading-tight text-[#d8edff] hover:text-white">
                      {item.title}
                    </h3>
                  </a>
                  <p className="mt-2 text-2xl italic text-[#4bb2ff]">
                    {index === 0 ? "Hajime Kataoka" : index === 1 ? "Bailey Reid; Allyson L Spence*; Cassandra Stroup" : "Eric Dahl*; Nikolaos E Efstathiou; Amit K Roy"}
                  </p>
                  <p className="mt-3 inline-block rounded-xl bg-[#02094f] px-4 py-2 text-xl font-semibold text-[#d7e7ff]">
                    {item.journal.toUpperCase()} (ISSN: {index === 0 ? "2639-4383" : index === 1 ? "2637-4501" : "2578-8760"})
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
