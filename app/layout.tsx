import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Arjunan E | Frontend & Mobile Developer — Futuristic Portfolio",
  description:
    "Frontend & Cross-Platform Mobile Developer with 4+ years of experience building production web and mobile apps with React.js, React Native, Angular, TypeScript, and REST APIs.",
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#04070d] text-slate-100 selection:bg-cyan-400/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
