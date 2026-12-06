import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Code2, Layers3, Sparkles, Workflow } from "lucide-react";
import { projects, services } from "@/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hylondon Tech | Website Development, Software & AI Automation",
  description:
    "Hylondon Tech builds modern websites, custom business systems and AI-powered automation solutions for businesses in Nigeria and worldwide.",
  openGraph: {
    title: "Hylondon Tech | Technology that moves business forward",
    description:
      "We design and build modern websites, intelligent business systems and practical automation that help businesses work smarter.",
    url: "https://hylondon-tech.vercel.app",
    siteName: "Hylondon Tech",
    locale: "en_NG",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> DIGITAL SOLUTIONS FOR GROWING BUSINESSES</div>
            <h1>Technology that moves <span>business forward.</span></h1>
            <p className="hero-description">
              We design and build modern websites, intelligent business systems and practical automation that help businesses work smarter.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/contact">Start a project <ArrowUpRight size={18} /></Link>
              <Link className="text-link" href="/projects">Explore our work <ArrowRight size={17} /></Link>
            </div>
            <div className="hero-note"><span className="note-line" /> Thoughtful design. Useful technology. Real business value.</div>
          </div>

          <div className="hero-visual" aria-label="Abstract technology illustration">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-core">
              <div className="core-mark">H<span>.</span></div>
              <span>HYLONDON TECH</span>
            </div>
            <div className="float-card float-card-top"><Code2 size={18} /><span>Web development</span><i /></div>
            <div className="float-card float-card-right"><Bot size={18} /><span>AI integration</span><i /></div>
            <div className="float-card float-card-bottom"><Workflow size={18} /><span>Business automation</span><i /></div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>SCROLL TO EXPLORE</span><ArrowDown size={16} />
          <span className="hero-bottom-right">NIGERIA · WORKING WORLDWIDE</span>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <p>Technology should solve problems, simplify work and create better experiences.</p>
          <span>THAT'S OUR APPROACH.</span>
        </div>
      </section>

      <section className="section section-services" id="services">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-kicker">WHAT WE DO</span><h2>Digital solutions built <span>around your business.</span></h2></div>
            <p>From your first website to the systems behind your operations, we help turn ideas and everyday business challenges into working digital products.</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = [Code2, Layers3, Sparkles, Workflow][index];
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-top"><span>{service.number}</span><Icon size={23} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  <Link href="/services" aria-label={`Learn about ${service.title}`}><ArrowUpRight size={19} /></Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-work">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-kicker">SELECTED WORK</span><h2>Ideas turned into <span>digital experiences.</span></h2></div>
            <Link className="text-link" href="/projects">View all projects <ArrowRight size={17} /></Link>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="work-card" key={project.name}>
                <a className="work-image" href={project.url} target="_blank" rel="noreferrer">
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.name}, a ${project.category} project`}
                    loading="lazy"
                  />
                  <span className="work-index">0{index + 1}</span>
                  <span className="work-open"><ArrowUpRight size={20} /></span>
                </a>
                <div className="work-meta"><span>{project.category}</span><h3>{project.name}</h3><p>{project.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-about">
        <div className="container about-panel">
          <div className="about-visual">
            <div className="about-image-frame"><img src="/images/lap.jpg" alt="Workspace with a laptop" /></div>
            <div className="about-stamp"><span>BUILD</span><b>WITH</b><span>PURPOSE</span></div>
          </div>
          <div className="about-copy">
            <span className="section-kicker">ABOUT HYLONDON TECH</span>
            <h2>Small details. <span>Meaningful solutions.</span></h2>
            <p>Hylondon Tech is a technology studio focused on building useful digital products for businesses and people. We bring together thoughtful interface design, reliable development and practical automation.</p>
            <p>Led by Hylondon, a full-stack developer, the studio takes a problem-first approach: understand what needs to work better, then build a solution around it.</p>
            <Link className="button button-outline" href="/about">More about us <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-kicker">HOW WE WORK</span><h2>A clear process. <span>No guesswork.</span></h2></div>
            <p>Good work starts with understanding the problem. Every project moves through clear stages, with communication along the way.</p>
          </div>
          <div className="process-grid">
            {[
              ["01", "Discover", "We learn about your goals, users, requirements and constraints."],
              ["02", "Plan", "We agree on the scope, deliverables, timeline and project milestones."],
              ["03", "Build", "We design, develop and review the solution with your feedback."],
              ["04", "Launch", "We deploy, hand over and help you keep the product running."]
            ].map(([number, title, description]) => (
              <div className="process-item" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div><span className="section-kicker">HAVE A PROJECT IN MIND?</span><h2>Let's build something <span>that works.</span></h2><p>Tell us what you're trying to achieve. We'll help you work out the right next step.</p></div>
          <Link className="button button-primary" href="/contact">Talk about your project <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
