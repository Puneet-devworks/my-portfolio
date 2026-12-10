import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { BASE_PATH } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Puneet Tiwari — Full Stack Developer | AI, RAG, Agentic Systems & Travel-Tech",
  icons: {
    icon: `${BASE_PATH}/favicon.ico`,
  },
  description:
    "Portfolio of Puneet Tiwari — Full Stack Developer with 8+ years of experience architecting scalable booking engines, enterprise microservices, and AI, RAG & Agentic Systems at TBO.COM, Classic Vacations, and SAP Labs.",
  keywords: [
    "Puneet Tiwari",
    "Full Stack Developer",
    "AI Engineer",
    "RAG",
    "Agentic Systems",
    "Next.js",
    "React",
    "Spring Boot",
    "Node.js",
    "AWS",
    "Travel Tech",
    "Software Engineer Bangalore",
  ],
  openGraph: {
    title: "Puneet Tiwari — Full Stack Developer",
    description:
      "8+ years building scalable full-stack platforms & travel-tech engines at TBO.COM, Classic Vacations, and SAP Labs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#0b0f17] font-sans text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
