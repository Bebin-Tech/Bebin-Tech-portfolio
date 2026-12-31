import type { Metadata, Viewport } from "next";
import "./globals.css";
import { portraitUrl } from "@/lib/identity";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bebin-tech.vercel.app"),
  verification: { google: "0TXbsBa2FcHmQusQslvk7IGzQTeaNZ_O51F5AX3kLGU" },
  title: "Bebin R — Full Stack & ML Developer",
  description:
    "Bebin R — AI & Data Science Student | Full Stack Developer | Machine Learning Enthusiast based in Coimbatore, Tamil Nadu, India.",
  keywords: [
    "Full Stack Developer",
    "Machine Learning Intern",
    "AI & Data Science",
    "React",
    "Python",
    "Django",
    "Flask",
    "MySQL",
    "Bebin R",
    "Coimbatore",
  ],
  authors: [{ name: "Bebin R", url: "https://bebin-tech-projects.vercel.app/bebin-r" }],
  creator: "Bebin R",
  openGraph: {
    title: "Bebin R — Full Stack & ML Developer",
    description:
      "Bebin R — AI & Data Science Student | Full Stack Developer | Machine Learning Enthusiast.",
    type: "website",
    locale: "en_IN",
    url: "https://bebin-tech.vercel.app/",
    siteName: "Bebin R",
    images: [
      {
        url: portraitUrl,
        width: 660,
        height: 652,
        type: "image/png",
        alt: "Bebin R — software developer and founder of Bebin Tech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bebin R — Full Stack & ML Developer",
    description:
      "AI & Data Science Student, ML Intern at Techvolt Software, Full Stack Developer.",
    images: [
      {
        url: portraitUrl,
        alt: "Bebin R — software developer and founder of Bebin Tech",
      },
    ],
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="aurora" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
