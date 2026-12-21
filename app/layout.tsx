import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { PORTFOLIO_PROFILE } from "./data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Arjunan E — Frontend & React Native Developer",
  description:
    "Frontend & Cross-Platform Mobile Developer with 4.5+ years of experience building FinTech, Field-Service, Consumer, and Sports Tech apps in React.js, React Native, Angular, and TypeScript.",
  keywords: [
    "Arjunan E",
    "Frontend Developer",
    "React Native Developer",
    "React.js",
    "Angular",
    "TypeScript",
    "Chennai",
    "Coimbatore",
    "Remote",
  ],
  authors: [{ name: "Arjunan E", url: "https://github.com/arjunbe780" }],
  creator: "Arjunan E",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Arjunan E — Frontend & React Native Developer",
    description:
      "4.5+ years building production web and cross-platform mobile applications with React.js, React Native, Angular, TypeScript, and REST APIs.",
    type: "website",
    url: "/",
    siteName: "Arjunan E — Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arjunan E — Frontend & React Native Developer",
    description:
      "Frontend & Cross-Platform Mobile Developer building FinTech, Field-Service, Consumer, and Sports Tech applications.",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070A12" },
    { media: "(prefers-color-scheme: light)", color: "#F7F9FC" },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PORTFOLIO_PROFILE.name,
  jobTitle: PORTFOLIO_PROFILE.title,
  email: `mailto:${PORTFOLIO_PROFILE.email}`,
  telephone: PORTFOLIO_PROFILE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
  knowsAbout: [
    "React.js",
    "React Native",
    "Angular",
    "TypeScript",
    "Node.js",
    "REST APIs",
    "Razorpay",
  ],
  sameAs: [PORTFOLIO_PROFILE.github, PORTFOLIO_PROFILE.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--accent)]/25 selection:text-[var(--text)]">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <Script
          id="person-jsonld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
