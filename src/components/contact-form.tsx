"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    console.log("EmailJS configuration check:", {
      serviceIdLoaded: Boolean(serviceId),
      templateIdLoaded: Boolean(templateId),
      publicKeyLoaded: Boolean(publicKey)
    });

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is incomplete.");
      setStatus("error");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: String(formData.get("name") || ""),
          from_email: String(formData.get("email") || ""),
          company: String(formData.get("company") || ""),
          service: String(formData.get("service") || ""),
          message: String(formData.get("message") || "")
        },
        { publicKey }
      );
      form.reset();
      setStatus("success");
    } catch (error: unknown) {
      console.error("EmailJS submission failed:", error);

      if (typeof error === "object" && error !== null) {
        const details = error as {
          status?: number;
          text?: string;
        };

        console.error("EmailJS error details:", {
          status: details.status,
          text: details.text
        });
      }

      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" type="text" placeholder="Full name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Business / organisation <span>(optional)</span>
          <input name="company" type="text" placeholder="Your business name" />
        </label>
        <label>
          What do you need?
          <select name="service" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            <option>Website development</option>
            <option>Web application / business system</option>
            <option>AI and workflow automation</option>
            <option>Maintenance and support</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <label>
        Tell us about your project
        <textarea name="message" rows={5} placeholder="What are you trying to build or improve?" required />
      </label>
      <button className="button button-primary form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? <><LoaderCircle className="spin" size={17} /> Sending...</> : <>Send enquiry <ArrowUpRight size={17} /></>}
      </button>
      {status === "success" && <p className="form-status success" role="status">Your enquiry has been sent. We'll get back to you.</p>}
      {status === "error" && <p className="form-status error" role="alert">We couldn't send your message. Check the EmailJS configuration or email us directly.</p>}
    </form>
  );
}
