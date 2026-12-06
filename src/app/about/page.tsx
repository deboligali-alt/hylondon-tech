import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Hylondon Tech | Our Story & Approach",
  description:
    "Learn about Hylondon Tech, a technology studio building modern websites, custom business applications and practical automation solutions for growing businesses.",
  openGraph: {
    title: "About Hylondon Tech",
    description:
      "Meet Hylondon Tech and discover our approach to building useful websites, business systems and automation solutions.",
    url: "https://hylondon-tech.vercel.app/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <section className="inner-page">
      <div className="container">
        <span className="section-kicker">ABOUT HYLONDON TECH</span>
        <h1 className="page-title">Technology with a <span>clear purpose.</span></h1>
        <div className="page-lead"><p>Hylondon Tech is a technology studio focused on creating modern websites, custom business systems and practical automation for growing businesses.</p></div>
        <div className="inner-content-grid">
          <div><h2>Our approach</h2><p>We believe technology is most valuable when it solves a real problem. That means listening carefully, understanding how a business works and choosing a solution that fits its actual needs.</p><p>Our work combines frontend experience, backend development, data management and integrations to create digital products that are clear, useful and maintainable.</p></div>
          <div className="founder-card"><span className="section-kicker">FOUNDER</span><h2>Hylondon</h2><p>Full-stack developer and builder focused on web technologies, business applications and emerging AI tools.</p><Link className="text-link" href="https://github.com/deboligali-alt" target="_blank">View GitHub <ArrowUpRight size={16} /></Link></div>
        </div>
        <div className="inner-cta"><h2>Have a challenge to solve?</h2><Link className="button button-primary" href="/contact">Let's talk <ArrowUpRight size={17} /></Link></div>
      </div>
    </section>
  );
}
