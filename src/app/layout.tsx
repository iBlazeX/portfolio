import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://iblazex.com"),
  title: "Archive | iBlaze",
  description:
    "The engineering archive of Shubham Kumar (iBlaze) — a third-year CS student building backend and systems software in Go and Rust, with a growing agentic-AI practice. Open to internships.",
  keywords: [
    "software engineer",
    "systems programming",
    "backend",
    "Go",
    "Rust",
    "agentic AI",
    "student portfolio",
    "internship",
  ],
  authors: [{ name: "Shubham Kumar" }],
  openGraph: {
    title: "Archive - iBlaze",
    description: "A software-inspired interactive engineering archive.",
    type: "website",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0607",
  width: "device-width",
  initialScale: 1,
  
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Webfonts via stylesheet link: no build-time fetch, degrades to
            system fonts if the network is unavailable. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
