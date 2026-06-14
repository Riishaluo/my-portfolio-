import type { Metadata, Viewport } from "next";
import { Outfit, Fira_Code } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Muhammed Rishal KP | MERN & Full-Stack Developer",
  description: "Portfolio of Muhammed Rishal KP, a MERN & Full-Stack Developer building fast, scalable web products. Specialize in Next.js, React, TypeScript, Node.js, and ERP systems.",
  keywords: [
    "Muhammed Rishal KP",
    "Rishal",
    "MERN Stack Developer",
    "Full Stack Developer",
    "Frontend Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Kerala Developer",
    "Calicut"
  ],
  authors: [{ name: "Muhammed Rishal KP", url: "https://connect-rishal.lovable.app" }],
  openGraph: {
    title: "Muhammed Rishal KP | MERN & Full-Stack Developer",
    description: "I design and ship full-stack applications with Next.js, React, TypeScript and Node.",
    url: "https://connect-rishal.lovable.app",
    siteName: "Muhammed Rishal KP Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Rishal KP | MERN & Full-Stack Developer",
    description: "I design and ship full-stack applications with Next.js, React, TypeScript and Node.",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${firaCode.variable} font-sans antialiased`}
      >
        {/* Dynamic Background */}
        <div className="mesh-bg" />
        <div className="grid-overlay" />
        {children}
      </body>
    </html>
  );
}
