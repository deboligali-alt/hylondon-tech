
import type { Metadata } from "next";
import { Inter } from "next/font/google";
// @ts-ignore: Next.js provides CSS side-effect imports during bundling.
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hylondon-tech.vercel.app"),

  title: {
    default: "Hylondon Tech | Website Development & Business Automation",
    template: "%s | Hylondon Tech",
  },

  description:
    "Hylondon Tech builds modern websites, custom business systems and AI-powered automation solutions that help businesses improve operations and grow.",

  applicationName: "Hylondon Tech",

  openGraph: {
    title: "Hylondon Tech | Technology that moves business forward",
    description:
      "We build modern websites, intelligent business systems and automation solutions that help businesses grow.",
    url: "https://hylondon-tech.vercel.app",
    siteName: "Hylondon Tech",
    locale: "en_NG",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://hylondon-tech.vercel.app/#organization",
      name: "Hylondon Tech",
      url: "https://hylondon-tech.vercel.app",
      logo: "https://hylondon-tech.vercel.app/icon.png",
      description:
        "Hylondon Tech builds modern websites, custom business systems and practical automation solutions for growing businesses.",
      areaServed: [
        {
          "@type": "Country",
          name: "Nigeria",
        },
        {
          "@type": "Place",
          name: "Worldwide",
        },
      ],
      knowsAbout: [
        "Website Development",
        "Software Development",
        "Business Automation",
        "Artificial Intelligence Integration",
        "Custom Business Systems",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://hylondon-tech.vercel.app/#website",
      name: "Hylondon Tech",
      url: "https://hylondon-tech.vercel.app",
      publisher: {
        "@id": "https://hylondon-tech.vercel.app/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
