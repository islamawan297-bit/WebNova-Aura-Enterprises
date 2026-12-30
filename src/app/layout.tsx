import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AGENCY_NAME } from "@/lib/data";
import { getPublicSiteSettings } from "@/lib/supabase/public-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${AGENCY_NAME} | Modern Web Design & Development Agency`,
    template: `%s | ${AGENCY_NAME}`,
  },
  description:
    "WebNova Aura Enterprises designs and engineers high-performance business websites, landing pages, and e-commerce platforms using Next.js and TypeScript.",
  openGraph: {
    title: `${AGENCY_NAME} | Modern Web Design & Development Agency`,
    description:
      "Transforming ideas into powerful digital experiences with modern Next.js architecture, refined dark UI, and accessible engineering.",
    type: "website",
    siteName: AGENCY_NAME,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getPublicSiteSettings();
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName || AGENCY_NAME,
    description: settings.tagline,
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#080B14] text-[#F8FAFC] selection:bg-[#8B5CF6]/40 selection:text-[#F8FAFC]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080B14]"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
