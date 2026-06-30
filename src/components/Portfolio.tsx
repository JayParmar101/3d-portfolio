"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { portfolioData as data } from "@/lib/portfolioData";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Project = (typeof data.projects)[number];
const nav = ["about", "skills", "experience", "projects", "contact"];
function Heading({ index, eyebrow, title, intro }: { index: string; eyebrow: string; title: string; intro?: string }) {
  return <div className="section-heading"><span className="section-index">{index}</span><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{intro && <p className="section-intro">{intro}</p>}</div></div>;
}
export function Portfolio() {
  const [active, setActive] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const smoother = useRef<ScrollSmoother | null>(null);
  const reduced = useReducedMotion();
  const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);
    const useNativeScroll = window.matchMedia("(max-width: 800px), (pointer: coarse)").matches;
    if (!useNativeScroll) {
      smoother.current = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: reduced ? 0.4 : 1.25,
        effects: !reduced,
      });
    }
    const context = gsap.context(() => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => gsap.fromTo(element, { opacity: 0, y: 56 }, { opacity: 1, y: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 86%" } }));
    }, root);
    return () => {
      smoother.current?.kill();
      smoother.current = null;
      context.revert();
    };
  }, [reduced]);
  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    history.replaceState(null, "", "#" + id);
    gsap.to(window, {
      scrollTo: { y: target, offsetY: 84 },
      duration: reduced ? 0.55 : 1.1,
      ease: "power3.inOut",
      overwrite: true,
    });
  };
  return <>
    <header className="nav-wrap"><a className="brand" href="#top" aria-label="Back to top" onClick={(event) => scrollToSection(event, "top")}>JP<span>.</span></a><nav className={menuOpen ? "is-open" : ""} aria-label="Primary navigation">{nav.map((item) => <a href={"#" + item} key={item} onClick={(event) => scrollToSection(event, item)}>{item}</a>)}</nav><a className="availability" href={"mailto:" + data.person.email}><i /> Available to connect</a><button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /></button></header>
    <div id="smooth-wrapper">
    <main id="smooth-content" ref={root}>
      <section className="hero" id="top" aria-labelledby="hero-title"><div className="hero-image" style={{ backgroundImage: `url("${assetBase}/assets/images/hero-workspace.png")` }} /><div className="hero-vignette" /><div className="hero-content"><p className="eyebrow"><span /> Building thoughtful systems since 2022</p><h1 id="hero-title"><span>Jay</span> Parmar</h1><p className="hero-role">{data.person.title} <b>/</b> API architect <b>/</b> Product builder</p><p className="hero-copy">I turn complex business workflows into fast, dependable digital products.</p><div className="hero-actions"><a className="button primary" href="#about" onClick={(event) => scrollToSection(event, "about")}>View my journey <span>↘</span></a><a className="button ghost" href="resume/Jay_Parmar_Resume.pdf" target="_blank">Résumé <span>↗</span></a></div></div><div className="scroll-cue"><span>Scroll to explore</span><i /></div></section>
      <section className="story-section about" id="about"><Heading index="01" eyebrow="Profile" title="Clean code. Calm systems." /><div className="about-grid" data-reveal><div className="portrait-card"><div className="portrait" style={{ backgroundImage: `url("${assetBase}/assets/profile/profile.jpg")` }} /><span className="portrait-tag">{data.person.location}</span></div><div className="about-copy">{data.person.summary.map((text) => <p key={text}>{text}</p>)}<div className="metrics"><div><strong>4+</strong><span>years building</span></div><div><strong>{data.projects.length}</strong><span>featured products</span></div><div><strong>{data.languages.length}</strong><span>languages</span></div></div></div></div></section>
      <section className="story-section" id="skills"><Heading index="02" eyebrow="Toolkit" title="Built for the backend. Fluent across the stack." intro="A pragmatic toolkit chosen for reliability, scale and maintainability." /><div className="skill-orbit" data-reveal><div className="skill-core"><span>Core</span><strong>Laravel</strong><small>ecosystem</small></div><div className="skill-cloud">{data.skills.map((skill, index) => <span key={skill} style={{ "--i": index } as React.CSSProperties}>{skill}</span>)}</div></div><div className="integration-row">{data.integrations.map((item) => <span key={item}>{item}</span>)}</div></section>
      <section className="story-section" id="experience"><Heading index="03" eyebrow="Experience" title="Shipping where it matters." /><div className="timeline">{data.experience.map((item, index) => <article className="timeline-item" key={item.company} data-reveal><div className="timeline-meta"><span>0{index + 1}</span><p>{item.period}</p><small>{item.location}</small></div><div className="timeline-card"><p className="eyebrow">{item.company}</p><h3>{item.role}</h3><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div></article>)}</div></section>
      <section className="story-section" id="projects"><Heading index="04" eyebrow="Selected work" title="Products with moving parts." intro="Operational platforms built around real people, real constraints and measurable workflows." /><div className="project-grid">{data.projects.map((project, index) => <button className="project-card" key={project.name} onClick={() => setActive(project)} data-reveal aria-label={"Read about " + project.name}><div className={"project-visual visual-" + (index + 1)}><span>0{index + 1}</span><i /><b>{project.name.slice(0, 2).toUpperCase()}</b></div><div className="project-info"><p>{project.period}</p><h3>{project.name}</h3><span>{project.stack.slice(0, 3).join(" · ")}</span><i>↗</i></div></button>)}</div></section>
      <section className="story-section contact" id="contact"><Heading index="05" eyebrow="Contact" title="Let’s build the useful thing." /><div className="contact-card" data-reveal><div><p>Have a workflow that deserves a calmer, faster system?</p><a className="contact-email" href={"mailto:" + data.person.email}>{data.person.email} <span>↗</span></a></div><div className="contact-links">{data.person.links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}<span>↗</span></a>)}<a href={"tel:+91" + data.person.phone}>+91 {data.person.phone}<span>↗</span></a></div></div><footer><span>© 2026 {data.person.name}</span><span>Designed in India · Built for the web</span><a href="#top" onClick={(event) => scrollToSection(event, "top")}>Back to top ↑</a></footer></section>
    </main>
    </div>
    {active && <div className="modal-backdrop" role="presentation" onMouseDown={() => setActive(null)}><div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onMouseDown={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setActive(null)} aria-label="Close project details">×</button><p className="eyebrow">{active.period}</p><h3 id="project-title">{active.name}</h3><p>{active.description}</p><ul>{active.highlights.map((item) => <li key={item}>{item}</li>)}</ul><div className="modal-tags">{active.stack.map((item) => <span key={item}>{item}</span>)}</div></div></div>}
  </>;
}
