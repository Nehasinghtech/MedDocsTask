import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&family=Raleway:wght@400;600;700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  .meddocs-root {
    --md-primary: #12385f;
    --md-primary-dark: #0d2d4a;
    --md-accent: #16a9d6;
    --md-bg-light: #f5f8fa;
    --md-border: #dbe8f2;
    font-family: 'Open Sans', sans-serif;
    color: #2f3b46;
    font-size: 14px;
    line-height: 1.6;
  }
  .top-bar { background: #fff; border-bottom: 1px solid #eee; padding: 6px 0; }
  .top-bar-inner { max-width: 1200px; margin: 0 auto; padding: 0 15px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }
  .top-bar-brand { font-size: 13px; font-weight: 600; color: #444; font-family: 'Raleway', sans-serif; }
  .top-bar-contact { display: flex; gap: 24px; align-items: center; flex-wrap: wrap; }
  .top-bar-contact-item { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #555; }
  .top-bar-contact-item .icon { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; }
  .icon-green { background: #25d366; color: #fff; }
  .icon-blue { background: #0072c6; color: #fff; }
  .top-bar-contact-item a { color: #0072c6; text-decoration: none; font-weight: 600; }
  .top-bar-contact-item span.label { font-size: 10px; color: #999; text-transform: uppercase; letter-spacing: 0.5px; display: block; }
  .navbar { background: var(--md-primary); position: sticky; top: 0; z-index: 1000; }
  .navbar-inner { max-width: 1200px; margin: 0 auto; padding: 0 15px; display: flex; justify-content: space-between; align-items: center; }
  .navbar-logo { padding: 10px 0; }
  .navbar-logo-text { color: #fff; font-family: 'Raleway', sans-serif; font-size: 22px; font-weight: 800; letter-spacing: 1px; }
  .navbar-logo-text span { color: var(--md-accent); }
  .hamburger { display: none; background: none; border: 1px solid rgba(255,255,255,0.4); color: #fff; padding: 6px 10px; cursor: pointer; border-radius: 3px; font-size: 18px; }
  .nav-links { display: flex; list-style: none; gap: 0; }
  .nav-links li a { color: #d7e2ea; text-decoration: none; padding: 18px 14px; display: block; font-size: 12.5px; font-weight: 600; letter-spacing: 0.3px; text-transform: uppercase; transition: color 0.2s, background 0.2s; }
  .nav-links li a:hover, .nav-links li a.active { color: #fff; background: var(--md-primary-dark); }
  .hero { position: relative; overflow: hidden; height: 420px; background: #0d2d4a; }
  .hero-slide { position: absolute; inset: 0; opacity: 0; transition: opacity 0.8s ease; display: flex; align-items: center; justify-content: center; text-align: center; }
  .hero-slide.active { opacity: 1; }
  .hero-slide-1 { background: linear-gradient(135deg, #0d2d4a 0%, #17507a 50%, #0d2d4a 100%); }
  .hero-slide-2 { background: linear-gradient(135deg, #1a3a5c 0%, #0d5c5c 50%, #1a3a5c 100%); }
  .hero-slide-3 { background: linear-gradient(135deg, #2c1a5c 0%, #1a2d5c 50%, #0d4a5c 100%); }
  .hero-content { color: #fff; padding: 20px; }
  .hero-content h1 { font-family: 'Raleway', sans-serif; font-size: 38px; font-weight: 800; margin-bottom: 12px; line-height: 1.2; }
  .hero-content h1 span { color: var(--md-accent); }
  .hero-content p { font-size: 16px; color: rgba(255,255,255,0.8); max-width: 600px; margin: 0 auto 24px; }
  .hero-btn { display: inline-block; background: var(--md-accent); color: #fff; padding: 12px 30px; border-radius: 3px; text-decoration: none; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; transition: background 0.2s; cursor: pointer; border: none; }
  .hero-btn:hover { background: #0f93be; }
  .hero-dots { position: absolute; bottom: 15px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; }
  .hero-dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.4); cursor: pointer; border: none; transition: background 0.2s; }
  .hero-dot.active { background: #fff; }
  .hero-arrow { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.15); border: none; color: #fff; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font-size: 18px; transition: background 0.2s; z-index: 10; }
  .hero-arrow:hover { background: rgba(255,255,255,0.35); }
  .hero-arrow-left { left: 15px; }
  .hero-arrow-right { right: 15px; }
  .articles-section { background: var(--md-bg-light); padding: 50px 0 30px; }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 15px; }
  .section-title { text-align: center; margin-bottom: 35px; }
  .section-title h2 { font-family: 'Raleway', sans-serif; font-size: 28px; font-weight: 700; color: var(--md-primary); position: relative; display: inline-block; padding-bottom: 12px; }
  .section-title h2::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 60px; height: 3px; background: var(--md-accent); }
  .articles-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .article-card { background: #fff; border: 1px solid var(--md-border); border-radius: 8px; padding: 22px; transition: box-shadow 0.2s, transform 0.2s; }
  .article-card:hover { box-shadow: 0 8px 24px rgba(18,56,95,0.12); transform: translateY(-3px); }
  .article-card h4 { font-size: 13.5px; font-weight: 700; color: var(--md-primary); line-height: 1.5; margin-bottom: 10px; }
  .article-card h4 a { color: var(--md-primary); text-decoration: none; }
  .article-card h4 a:hover { color: var(--md-accent); }
  .article-card .author { font-size: 12px; color: #777; margin-bottom: 8px; font-style: italic; }
  .article-journal { font-size: 11px; color: var(--md-accent); font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; }
  .about-section { padding: 60px 0; background: #fff; }
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; }
  .about-text .pre-title { font-size: 12px; color: var(--md-accent); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
  .about-text h2 { font-family: 'Raleway', sans-serif; font-size: 30px; font-weight: 800; color: var(--md-primary); margin-bottom: 18px; line-height: 1.3; }
  .about-text p { font-size: 14px; color: #666; margin-bottom: 15px; line-height: 1.8; }
  .btn-primary { display: inline-block; background: var(--md-primary); color: #fff; padding: 11px 28px; border-radius: 3px; text-decoration: none; font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; transition: background 0.2s; cursor: pointer; }
  .btn-primary:hover { background: var(--md-primary-dark); }
  .about-img { border-radius: 6px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.12); }
  .about-img-placeholder { width: 100%; height: 320px; background: linear-gradient(135deg, #e8f4fd 0%, #c3dff7 100%); display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 16px; color: var(--md-primary); }
  .about-img-placeholder .big-icon { font-size: 64px; }
  .about-img-placeholder p { font-weight: 600; font-size: 15px; color: #1a5276; }
  .journals-section { padding: 60px 0; background: var(--md-bg-light); }
  .journals-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 10px; }
  .journal-card { background: #fff; border: 1px solid var(--md-border); border-radius: 6px; padding: 28px 20px; text-align: center; transition: box-shadow 0.2s, transform 0.2s; cursor: pointer; }
  .journal-card:hover { box-shadow: 0 8px 24px rgba(26,58,92,0.15); transform: translateY(-4px); border-color: var(--md-accent); }
  .journal-icon { width: 72px; height: 72px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-size: 30px; }
  .icon-bio { background: #e8f5e9; }
  .icon-nut { background: #fff3e0; }
  .icon-add { background: #fce4ec; }
  .icon-com { background: #e3f2fd; }
  .icon-gas { background: #f3e5f5; }
  .icon-neu { background: #e0f7fa; }
  .journal-card h4 { font-size: 14px; font-weight: 700; color: var(--md-primary); margin-bottom: 10px; font-family: 'Raleway', sans-serif; }
  .journal-card p { font-size: 12.5px; color: #888; line-height: 1.6; margin-bottom: 16px; }
  .journal-link { font-size: 12px; color: var(--md-accent); font-weight: 700; text-transform: uppercase; text-decoration: none; letter-spacing: 0.3px; }
  .journal-link:hover { color: #1a3a5c; }
  .view-all-wrap { text-align: center; margin-top: 35px; }
  .ebooks-section { padding: 60px 0; background: var(--md-primary); }
  .ebooks-section .section-title h2 { color: #fff; }
  .ebooks-section .section-title h2::after { background: #4fc3f7; }
  .ebooks-pre { font-size: 12px; color: var(--md-accent); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; text-align: center; margin-bottom: 6px; }
  .ebooks-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .ebook-card { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; padding: 22px 16px; text-align: center; transition: background 0.2s, transform 0.2s; cursor: pointer; }
  .ebook-card:hover { background: rgba(255,255,255,0.15); transform: translateY(-4px); }
  .ebook-cover { width: 80px; height: 106px; background: linear-gradient(135deg, #4fc3f7, #1a5276); margin: 0 auto 14px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 32px; box-shadow: 4px 4px 10px rgba(0,0,0,0.3); }
  .ebook-card h5 { font-size: 12px; font-weight: 600; color: #cdd8e0; line-height: 1.5; }
  .ebooks-view-all { text-align: center; margin-top: 30px; }
  .btn-outline-light { display: inline-block; border: 2px solid rgba(255,255,255,0.5); color: #fff; padding: 10px 28px; border-radius: 3px; text-decoration: none; font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.2s; cursor: pointer; }
  .btn-outline-light:hover { background: rgba(255,255,255,0.1); border-color: #fff; }
  .conferences-section { padding: 60px 0; background: #fff; }
  .conf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; }
  .conf-img-placeholder { height: 280px; background: linear-gradient(135deg, #e8f4fd, #c3dff7); border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 12px; color: var(--md-primary); font-size: 60px; }
  .conf-text .pre-title { font-size: 12px; color: var(--md-accent); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
  .conf-text h2 { font-family: 'Raleway', sans-serif; font-size: 28px; font-weight: 800; color: var(--md-primary); margin-bottom: 16px; }
  .conf-text p { color: #666; line-height: 1.8; margin-bottom: 24px; font-size: 14px; }
  .cta-strip { background: #f5f8fa; border-top: 1px solid #e2ecf3; border-bottom: 1px solid #e2ecf3; padding: 36px 0; text-align: center; }
  .cta-strip h3 { font-family: 'Raleway', sans-serif; font-size: 22px; font-weight: 700; color: var(--md-primary); margin-bottom: 10px; }
  .cta-strip p { color: #777; margin-bottom: 20px; font-size: 14px; }
  .footer { background: var(--md-primary-dark); color: #aab8c2; padding: 50px 0 0; }
  .footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 40px; padding-bottom: 40px; }
  .footer-col h5 { font-family: 'Raleway', sans-serif; font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 18px; padding-bottom: 10px; border-bottom: 2px solid #4fc3f7; display: inline-block; }
  .footer-col .logo-text { font-family: 'Raleway', sans-serif; font-size: 20px; font-weight: 800; color: #fff; margin-bottom: 14px; display: block; }
  .footer-col .logo-text span { color: #4fc3f7; }
  .footer-col p { font-size: 13px; line-height: 1.7; color: #8a9fad; margin-bottom: 12px; }
  .footer-col ul { list-style: none; }
  .footer-col ul li { margin-bottom: 7px; }
  .footer-col ul li a { color: #8a9fad; text-decoration: none; font-size: 13px; transition: color 0.2s; display: flex; align-items: center; gap: 6px; }
  .footer-col ul li a::before { content: '›'; color: var(--md-accent); font-size: 16px; font-weight: 700; }
  .footer-col ul li a:hover { color: #4fc3f7; }
  .footer-contact-item { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 12px; font-size: 13px; color: #8a9fad; }
  .footer-contact-item .icon { color: #4fc3f7; margin-top: 2px; font-size: 14px; }
  .footer-contact-item a { color: #4fc3f7; text-decoration: none; }
  .social-links { display: flex; gap: 10px; margin-top: 12px; }
  .social-link { width: 34px; height: 34px; border-radius: 50%; background: rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; color: #aab8c2; text-decoration: none; font-size: 14px; transition: background 0.2s, color 0.2s; font-weight: 700; }
  .social-link:hover { background: #4fc3f7; color: #0d2d4a; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.08); padding: 18px 0; text-align: center; font-size: 12px; color: #5d7a8a; }
  .partners-section { background: var(--md-bg-light); padding: 40px 0; border-top: 1px solid #e2ecf3; }
  .partners-title { text-align: center; font-family: 'Raleway', sans-serif; font-size: 16px; font-weight: 700; color: var(--md-primary); margin-bottom: 24px; text-transform: uppercase; letter-spacing: 0.5px; }
  .partners-grid { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
  .partner-badge { background: #fff; border: 1px solid #dce9f3; border-radius: 8px; padding: 8px 16px; font-size: 12px; color: var(--md-primary); font-weight: 600; transition: border-color 0.2s, color 0.2s; cursor: pointer; }
  .partner-badge:hover { border-color: #4fc3f7; color: #4fc3f7; }
  @media (max-width: 900px) {
    .articles-grid, .journals-grid { grid-template-columns: 1fr 1fr; }
    .ebooks-grid { grid-template-columns: repeat(2, 1fr); }
    .about-grid, .conf-grid { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 600px) {
    .hamburger { display: block; }
    .nav-links { display: none; flex-direction: column; }
    .nav-links.open { display: flex; }
    .nav-links li a { padding: 12px 15px; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .articles-grid, .journals-grid, .ebooks-grid { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr; }
    .hero { height: 320px; }
    .hero-content h1 { font-size: 24px; }
    .top-bar-contact { gap: 12px; }
  }
`;

const navItems = [
  "HOME",
  "ABOUT US",
  "JOURNALS",
  "eBOOKS",
  "CONFERENCES",
  "FAQ'S",
  "MEMBERSHIP",
  "INDEXING",
  "CONTACT US",
];
const journals = [
  {
    icon: "🧬",
    bg: "icon-bio",
    name: "Biotechnology",
    desc: "Biotechnology modifies products or processes for specific uses using living organisms or their components.",
    link: "#",
  },
  {
    icon: "🥗",
    bg: "icon-nut",
    name: "Clinical Nutrition",
    desc: "Clinical nutrition aims to maintain healthy energy balance in patients and provide essential nutrients.",
    link: "#",
  },
  {
    icon: "🧠",
    bg: "icon-add",
    name: "Addiction and Recovery",
    desc: "Addiction is one of the major issues across the globe. Several factors lead to addiction disorders.",
    link: "#",
  },
  {
    icon: "🏘️",
    bg: "icon-com",
    name: "Community Medicine",
    desc: "Community medicine deals with the health issues of a community at the population level.",
    link: "#",
  },
  {
    icon: "🫁",
    bg: "icon-gas",
    name: "Gastroenterology",
    desc: "Gastroenterology majorly focuses on the digestive system, from oesophagus to anus.",
    link: "#",
  },
  {
    icon: "🧪",
    bg: "icon-neu",
    name: "Neurology",
    desc: "Neurology covers investigations and treatments of nervous system disorders and diseases.",
    link: "#",
  },
];
const articles = [
  {
    title:
      "Effects of SGLT2 Inhibitor on Neurohormonal Activity and Electrolyte Management in an Elderly Patient with Type 2 Diabetes Mellitus and Acute Heart Failure: A Case Report",
    author: "Hajime Kataoka",
    journal: "ANNALS OF CARDIOLOGY AND VASCULAR MEDICINE (ISSN: 2639-4383)",
  },
  {
    title:
      "A Review of the Gastrointestinal Effects Associated with COVID-19 Infections",
    author: "Bailey Reid; Allyson L Spence; Cassandra Stroup",
    journal:
      "ANNALS OF GASTROENTEROLOGY AND THE DIGESTIVE SYSTEM (ISSN: 2637-4501)",
  },
  {
    title:
      "Nanoparticles Mitigate Retinal Pigment Epithelium (RPE) Death - Using APRE19 Cell Model",
    author: "Eric Dahl; Nikolaos E Efstathiou; Amit K Roy",
    journal: "JOURNAL OF NANOMEDICINE (ISSN: 2578-8760)",
  },
];
const ebooks = [
  { title: "Alzheimer's Disease and Treatment", colorA: "#6d5bd0", colorB: "#3b2c84" },
  { title: "An eBook on Pharmaceutical Chemistry", colorA: "#0ea5e9", colorB: "#164e63" },
  { title: "An eBook on Vascular Diseases", colorA: "#ef4444", colorB: "#7f1d1d" },
  { title: "Importance & Applications of Nanotechnology", colorA: "#14b8a6", colorB: "#134e4a" },
  { title: "Principles of Modern Chemistry", colorA: "#f59e0b", colorB: "#78350f" },
  { title: "Recent Trends in Biotechnology", colorA: "#22c55e", colorB: "#14532d" },
  { title: "Research Trends of Microbiology", colorA: "#8b5cf6", colorB: "#4c1d95" },
  { title: "Transfusion Medicine", colorA: "#ec4899", colorB: "#831843" },
];
const quickLinks = [
  "Home",
  "About",
  "Journals",
  "eBooks",
  "Conferences",
  "FAQ's",
  "Membership",
  "Contact Us",
  "Submit Manuscript",
  "Author Guidelines",
  "Join As A Reviewer",
  "Open Access",
  "Peer Review",
  "Plagiarism",
  "Publication Fee",
];
const mainLinks = ["Journals", "Conferences", "eBooks"];
const partners = [
  "Cancer Science",
  "Vaccine Studies",
  "Gynecology",
  "Food Nutrition",
  "Nursing Science",
  "Public Health",
  "The Pharma",
  "Infectious Disease",
  "Neuro Care",
  "Catalysis",
  "Neonatal Biology",
  "Neonatal Disorders",
  "Mutation",
  "Nanotechnology",
  "Toxicology",
  "Cell Biology",
  "Bioanalytical Research",
  "Renal Disorders",
  "Epidemiology",
  "Histology",
];
const heroSlides = [
  {
    cls: "hero-slide-1",
    title: (
      <>
        <span>MedDocs</span> Publishers
      </>
    ),
    sub: "Open Access Peer Reviewed Medical Journals - Advancing Science for Humanity",
    btn: "View All Journals",
  },
  {
    cls: "hero-slide-2",
    title: (
      <>
        Medical <span>eBooks</span>
      </>
    ),
    sub: "Comprehensive eBooks covering latest discoveries in Medicine, Science & Technology",
    btn: "Browse eBooks",
  },
  {
    cls: "hero-slide-3",
    title: (
      <>
        International <span>Conferences</span>
      </>
    ),
    sub: "Global platforms for face-to-face discussions on the latest scientific advancements",
    btn: "View Conferences",
  },
];

function makeEbookCover(title, colorA, colorB) {
  const initials = title
    .split(" ")
    .filter((word) => word.length > 0)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='320' viewBox='0 0 240 320'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='${colorA}'/>
        <stop offset='100%' stop-color='${colorB}'/>
      </linearGradient>
    </defs>
    <rect width='240' height='320' rx='14' fill='url(#g)'/>
    <rect x='18' y='18' width='204' height='284' rx='10' fill='rgba(255,255,255,0.10)'/>
    <text x='120' y='176' text-anchor='middle' font-size='68' font-family='Arial, sans-serif' font-weight='700' fill='white'>${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function TopBarSection() {
  return (
    <div className="top-bar">
      <div className="top-bar-inner">
        <div className="top-bar-brand">Welcome to MedDocs Publishers</div>
        <div className="top-bar-contact">
          <div className="top-bar-contact-item">
            <div className="icon icon-green">💬</div>
            <div>
              <span className="label">Whatsapp Number</span>
              <a href="https://wa.me/+16087186264">+1 (608) 718-6264</a>
            </div>
          </div>
          <div className="top-bar-contact-item">
            <div className="icon icon-blue">✉️</div>
            <div>
              <span className="label">EMAIL</span>
              <a href="mailto:support@meddocsonline.org">
                support@meddocsonline.org
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavbarSection({ navOpen, activePage, onToggle, onSelect }) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <span className="navbar-logo-text">
            Med<span>Docs</span>
          </span>
        </div>
        <button className="hamburger" onClick={onToggle}>
          ☰
        </button>
        <ul className={`nav-links${navOpen ? " open" : ""}`}>
          {navItems.map((item) => (
            <li key={item}>
              <a
                href="#"
                className={activePage === item ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(item);
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function HeroSection({ slide, onPrev, onNext, onDot }) {
  return (
    <div className="hero">
      {heroSlides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide ${s.cls}${slide === i ? " active" : ""}`}
        >
          <div className="hero-content">
            <h1>{s.title}</h1>
            <p>{s.sub}</p>
            <button className="hero-btn">{s.btn}</button>
          </div>
        </div>
      ))}
      <button className="hero-arrow hero-arrow-left" onClick={onPrev}>
        ‹
      </button>
      <button className="hero-arrow hero-arrow-right" onClick={onNext}>
        ›
      </button>
      <div className="hero-dots">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${slide === i ? " active" : ""}`}
            onClick={() => onDot(i)}
          />
        ))}
      </div>
    </div>
  );
}

function ArticlesSection() {
  return (
    <section className="articles-section">
      <div className="container">
        <div className="section-title">
          <h2>Articles</h2>
        </div>
        <div className="articles-grid">
          {articles.map((a) => (
            <div className="article-card" key={a.title}>
              <h4>
                <a href="#">{a.title}</a>
              </h4>
              <p className="author">{a.author}</p>
              <div className="article-journal">{a.journal}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <p className="pre-title">Welcome to meddocs</p>
            <h2>About Us</h2>
            <p>
              MedDocs Publishers is a very well-dedicated in publishing various
              informative medical journals which acts as a powerhouse to bring
              the physicians and the entire medical fraternity the best research
              with latest discovered key information in a completely
              understandable and clinically useful format.
            </p>
            <p>
              This is certainly a career companion for all physicians and
              medical researchers. The practicing physicians can be well
              informed about the various new developments in the field which is
              very necessary to treat patients in the best possible way.
            </p>
            <a className="btn-primary" href="#">
              Read More
            </a>
          </div>
          <div className="about-img">
            <div className="about-img-placeholder">
              <div className="big-icon">🏥</div>
              <p>MedDocs Publishers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function JournalsSection() {
  return (
    <section className="journals-section">
      <div className="container">
        <div className="section-title">
          <h2>Open Access Peer Reviewed Journals</h2>
        </div>
        <p
          style={{
            textAlign: "center",
            color: "#666",
            maxWidth: 750,
            margin: "-15px auto 30px",
            fontSize: 14,
            lineHeight: 1.7,
          }}
        >
          We are dedicated to publish informative journals covering various
          areas of science, medicine and latest technology. All our published
          journals are peer-reviewed academic and scholarly articles based on
          novel achievements and research findings.
        </p>
        <div className="journals-grid">
          {journals.map((j) => (
            <div className="journal-card" key={j.name}>
              <div className={`journal-icon ${j.bg}`}>{j.icon}</div>
              <h4>{j.name}</h4>
              <p>{j.desc}</p>
              <a className="journal-link" href={j.link}>
                Read More →
              </a>
            </div>
          ))}
        </div>
        <div className="view-all-wrap">
          <a className="btn-primary" href="#">
            View All Journals
          </a>
        </div>
      </div>
    </section>
  );
}

function EbooksSection() {
  return (
    <section className="ebooks-section">
      <div className="container">
        <p className="ebooks-pre">meddocs</p>
        <div className="section-title">
          <h2>E-Books</h2>
        </div>
        <div className="ebooks-grid">
          {ebooks.map((b) => (
            <div className="ebook-card" key={b.title}>
              <div className="ebook-cover"><img src={makeEbookCover(b.title, b.colorA, b.colorB)} alt={b.title} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8 }} /></div>
              <h5>{b.title}</h5>
            </div>
          ))}
        </div>
        <div className="ebooks-view-all">
          <a className="btn-outline-light" href="#">
            View All E-Books
          </a>
        </div>
      </div>
    </section>
  );
}

function ConferencesSection() {
  return (
    <section className="conferences-section">
      <div className="container">
        <div className="conf-grid">
          <div className="conf-img-placeholder">🎓</div>
          <div className="conf-text">
            <p className="pre-title">meddocs</p>
            <h2>Conferences</h2>
            <p>
              We have a wing which is dedicated to organize international
              conferences in various parts of the world. It provides a great
              platform for face to face discussions on various latest
              advancements. The organizing committee leads the conference in the
              most fruitful manner.
            </p>
            <p>
              These conferences are being organized with the necessary
              cooperation of the learned societies, the industry leading
              companies and various scholarly associations which provides an
              active forum to share newly discovered ideas and knowledge for the
              betterment of society and humanity as a whole.
            </p>
            <a className="btn-primary" href="#">
              Read More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaStrip() {
  return (
    <div className="cta-strip">
      <div className="container">
        <h3>MedDocs Publishers</h3>
        <p>
          We always work towards offering the best to you. For any queries,
          please feel free to get in touch with us. Also you may post your
          valuable feedback after reading our journals, ebooks and after
          visiting our conferences.
        </p>
        <a className="btn-primary" href="#">
          Contact Us
        </a>
      </div>
    </div>
  );
}

function PartnersSection() {
  return (
    <section className="partners-section">
      <div className="container">
        <div className="partners-title">Partnered Content Networks</div>
        <div className="partners-grid">
          {partners.map((p) => (
            <span key={p} className="partner-badge">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <span className="logo-text">
              Med<span>Docs</span>
            </span>
            <p>
              The journals, e-books and conferences are being published and
              organized in order to spread information on the latest
              technological and scientific researches among the core group for
              the betterment of mankind.
            </p>
            <div className="social-links">
              <a className="social-link" href="#">
                f
              </a>
              <a className="social-link" href="#">
                𝕏
              </a>
              <a className="social-link" href="#">
                G+
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h5>Contact Us</h5>
            <div className="footer-contact-item">
              <span className="icon">📍</span>
              <span>
                <strong>MedDocs Publishers LLC</strong>
                <br />
                Suite 200-A, 401 Ryland St,
                <br />
                Reno, NV 89502, United States
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="icon">✉️</span>
              <a href="mailto:support@meddocsonline.org">
                support@meddocsonline.org
              </a>
            </div>
            <div className="footer-contact-item">
              <span className="icon">🌐</span>
              <a href="#">www.meddocsonline.org</a>
            </div>
          </div>
          <div className="footer-col">
            <h5>Quick Links</h5>
            <ul>
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h5>Main Links</h5>
            <ul>
              {mainLinks.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
            <h5 style={{ marginTop: 24 }}>Follow Us</h5>
            <ul>
              {["Facebook", "Twitter", "Google +"].map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          Copyright © 2018-2019 Meddocs. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default function MedDocsOnline() {
  const [navOpen, setNavOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [activePage, setActivePage] = useState("HOME");

  const prevSlide = () =>
    setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setSlide((s) => (s + 1) % heroSlides.length);

  return (
    <div className="meddocs-root">
      <style>{styles}</style>
      <TopBarSection />
      <NavbarSection
        navOpen={navOpen}
        activePage={activePage}
        onToggle={() => setNavOpen((o) => !o)}
        onSelect={(item) => {
          setActivePage(item);
          setNavOpen(false);
        }}
      />
      <HeroSection
        slide={slide}
        onPrev={prevSlide}
        onNext={nextSlide}
        onDot={setSlide}
      />
      <ArticlesSection />
      <AboutSection />
      <JournalsSection />
      <EbooksSection />
      <ConferencesSection />
      <CtaStrip />
      <PartnersSection />
      <FooterSection />
    </div>
  );
}
