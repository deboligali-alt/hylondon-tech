import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data";

export const metadata: Metadata = {
  title: "Our Projects | Website & Software Development Portfolio",
  description:
    "Explore selected projects by Hylondon Tech, showcasing website development, digital experiences and custom software solutions.",
  openGraph: {
    title: "Projects | Hylondon Tech",
    description:
      "Explore websites and digital solutions built by Hylondon Tech.",
    url: "https://hylondon-tech.vercel.app/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <section className="inner-page">
      <div className="container">
        <span className="section-kicker">SELECTED WORK</span>
        <h1 className="page-title">A selection of <span>things we've built.</span></h1>
        <div className="page-lead"><p>A few examples of digital experiences and websites from the Hylondon development journey. Each project has its own goals and requirements.</p></div>
        <div className="projects-grid projects-page-grid">
          {projects.map((project, index) => (
            <article className="work-card" key={project.name}>
              <a className="work-image" href={project.url} target="_blank" rel="noreferrer">
                <img src={project.image} alt={`${project.name} preview`} />
                <span className="work-index">0{index + 1}</span>
                <span className="work-open"><ArrowUpRight size={20} /></span>
              </a>
              <div className="work-meta"><span>{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16} /></a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
