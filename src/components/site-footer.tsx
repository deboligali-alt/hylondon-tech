import Link from "next/link";
import { ArrowUpRight, Github, Mail } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link href="/" className="brand footer-brand">HYLONDON<span>.</span><small>TECH</small></Link>
          <p className="footer-copy">
            We build digital experiences, business systems and practical automation that help businesses move forward.
          </p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <Link href="/services">Services</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-links">
          <h3>Get in touch</h3>
          <a href="mailto:deboligali@gmail.com"><Mail size={16} /> deboligali@gmail.com</a>
          <a href="https://github.com/deboligali-alt" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <a href="https://x.com/hylondon02" target="_blank" rel="noreferrer"><ArrowUpRight size={16} /> X / Twitter</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Hylondon Tech. All rights reserved.</span>
        <span>Built with purpose.</span>
      </div>
    </footer>
  );
}
