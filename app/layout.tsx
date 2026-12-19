import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { profile } from "@/data/profile";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description = `${profile.name} — ${profile.title} with ${profile.experience.toLowerCase()} of experience. ${profile.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} | ${profile.title}`, template: `%s | ${profile.name}` },
  description,
  keywords: ["Data Engineer", "ETL", "ELT", "Data Pipelines", "Data Warehouse", "PySpark", "SQL", "Python", profile.name],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title: `${profile.name} | ${profile.title}`,
    description,
    url: siteUrl,
    images: [{ url: profile.photo, alt: profile.name }],
  },
  twitter: { card: "summary_large_image", title: `${profile.name} | ${profile.title}`, description, images: [profile.photo] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#08090D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: siteUrl,
    image: `${siteUrl}${profile.photo}`,
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
