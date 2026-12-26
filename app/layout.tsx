import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import Script from "next/script";
import { PortfolioProvider } from "./components/PortfolioProvider";
import { PORTFOLIO_PROFILE } from "./data/portfolio";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  title: `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.title}`,
  description:
    "Frontend & Cross-Platform Mobile Developer with 4.5+ years of experience building FinTech ledgers, Field-Service apps, Consumer platforms, and Sports Tech in React.js, React Native, Angular, and TypeScript.",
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
  authors: [{ name: PORTFOLIO_PROFILE.name, url: PORTFOLIO_PROFILE.github }],
  creator: PORTFOLIO_PROFILE.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.title}`,
    description:
      "4.5+ years shipping production web and cross-platform mobile applications with React.js, React Native, Angular, TypeScript, and REST APIs.",
    type: "website",
    url: "/",
    siteName: `${PORTFOLIO_PROFILE.name} — Portfolio`,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.title}`,
    description:
      "Frontend & Cross-Platform Mobile Developer building FinTech, Field-Service, Consumer, and Sports Tech applications.",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F5F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0E14" },
  ],
};

const themeInitScript = `(function(){try{var m=localStorage.getItem("portfolio-theme-mode");if(m==="dark"||(m!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.dataset.mode="dark";}}catch(e){}})();`;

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
    "Python",
    "Laravel",
    "REST APIs",
    "Razorpay",
  ],
  sameAs: [PORTFOLIO_PROFILE.github, PORTFOLIO_PROFILE.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${onest.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--accent-gold)]/25 selection:text-[var(--foreground)]">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <Script
          id="person-jsonld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
