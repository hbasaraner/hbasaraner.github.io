import type { Metadata } from "next";
import { Source_Code_Pro } from "next/font/google";
import "./globals.css";

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-code-pro",
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hayrettin Başaraner - Frontend Developer",
  description:
    "Passionate frontend developer crafting pixel-perfect, performant web experiences with React, TypeScript & Next.js. Transforming ideas into intuitive digital interfaces that users love.",
  authors: [{ name: "Hayrettin Başaraner" }],
  keywords: [
    "frontend developer",
    "react developer",
    "typescript expert",
    "next.js specialist",
    "tailwind css",
    "web development",
    "UI/UX design",
    "javascript",
    "responsive design",
    "modern web technologies",
    "performance optimization",
    "user experience",
    "clean code",
    "portfolio",
    "hayrettin başaraner",
  ],
  openGraph: {
    title: "Hayrettin Başaraner - Frontend Developer",
    description:
      "Transforming ideas into beautiful, performant web experiences. Specializing in React, TypeScript, and cutting-edge frontend technologies.",
    type: "website",
    url: "https://hbasaraner.github.io",
    siteName: "Hayrettin Başaraner",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hayrettin Başaraner - Frontend Developer",
    description:
      "Crafting exceptional web experiences with React, TypeScript & Next.js. Building the future of the web, one component at a time.",
    creator: "@hbasaraner",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

/**
 * Root layout: wraps every page in the <html>/<body> shell with global fonts and styles.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceCodePro.variable}`}
      suppressHydrationWarning
    >
      <body className="font-mono antialiased">{children}</body>
    </html>
  );
}
