import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data";

export const metadata: Metadata = {
  title: "Website Development & Business Automation Services",
  description:
    "Explore Hylondon Tech's website development, custom business systems and AI automation services for businesses in Nigeria and beyond.",
  openGraph: {
    title: "Our Services | Hylondon Tech",
    description:
      "Modern websites, custom business systems and practical automation solutions to help businesses grow.",
    url: "https://hylondon-tech.vercel.app/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <section className="inner-page">
      <div className="container">
        <span className="section-kicker">OUR SERVICES</span>
        <h1 className="page-title">The right technology <span>for the work ahead.</span></h1>
        <div className="page-lead"><p>We help businesses establish a stronger digital presence, improve operations and build tools around the way they work.</p></div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div><h2>{service.title}</h2><p>{service.description}</p></div>
              <ul>{service.items.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="inner-cta"><h2>Not sure what you need?</h2><Link className="button button-primary" href="/contact">Tell us about it <ArrowUpRight size={17} /></Link></div>
      </div>
    </section>
  );
}
