import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { RevealObserver } from "@/components/reveal-observer";
import { profile } from "@/lib/content";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains" });

const description =
  "Bikash Kunwar — systems administrator and DevOps engineer in Kathmandu, Nepal. Windows Server and IIS fleets, Jenkins CI/CD, Linux application servers, PowerShell automation, and documentation for every fix.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: "Bikash Kunwar — Systems & DevOps Engineer",
  description,
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.url,
    title: "Bikash Kunwar — Systems & DevOps Engineer",
    description:
      "I keep infrastructure boringly reliable: Windows Server and IIS estates, Jenkins pipelines, Linux application servers, and notes for everything.",
    siteName: "Bikash Kunwar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bikash Kunwar — Systems & DevOps Engineer",
    description:
      "I keep infrastructure boringly reliable: Windows Server and IIS estates, Jenkins pipelines, Linux application servers, and notes for everything.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090c",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.url,
  address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
  knowsAbout: ["Windows Server", "IIS", "SQL Server", "Linux", "Jenkins", "GitLab", "Docker", "PowerShell", "Python"],
  sameAs: [profile.github, profile.notes],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <noscript>
          <style>{`.reveal { opacity: 1; transform: none; }`}</style>
        </noscript>
        <Nav />
        {children}
        <Footer />
        <RevealObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
