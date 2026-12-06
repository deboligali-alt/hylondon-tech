import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="inner-page contact-page">
      <div className="container">
        <span className="section-kicker">CONTACT HYLONDON TECH</span>
        <h1 className="page-title">Let's talk about <span>your next project.</span></h1>
        <div className="contact-layout">
          <div className="contact-intro">
            <p>Share a little about what you want to build, improve or automate. We'll review your enquiry and get back to you.</p>
            <div className="contact-detail"><Mail size={19} /><div><span>EMAIL</span><a href="mailto:deboligali@gmail.com">deboligali@gmail.com</a></div></div>
            <div className="contact-detail"><MapPin size={19} /><div><span>LOCATION</span><p>Nigeria · Available for remote projects</p></div></div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
