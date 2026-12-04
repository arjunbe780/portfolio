import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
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

export const metadata: Metadata = {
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
  openGraph: {
    title: "Arjunan E — Frontend & React Native Developer",
    description:
      "4.5+ years building production web and cross-platform mobile applications with React.js, React Native, Angular, TypeScript, and REST APIs.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arjunan E — Frontend & React Native Developer",
    description:
      "Frontend & Cross-Platform Mobile Developer building FinTech, Field-Service, Consumer, and Sports Tech applications.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070A12" },
    { media: "(prefers-color-scheme: light)", color: "#F7F9FC" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--accent)]/25 selection:text-[var(--text)]">
        {children}
      </body>
    </html>
  );
}
