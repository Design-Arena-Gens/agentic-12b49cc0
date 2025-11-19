import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://agentic-12b49cc0.vercel.app"),
  title: "Careersure | SSC GD Exam Prep Campaign",
  description:
    "Experience the Careersure SSC GD Exam Prep Bootcamp campaign. Watch the ad, explore features, and join the 90-day pathway to your dream uniform.",
  openGraph: {
    title: "Careersure SSC GD Prep | Ad Experience",
    description:
      "Immersive landing page featuring the official Careersure SSC GD Exam Prep ad plus curriculum highlights, success stats, and FAQs.",
    url: "https://agentic-12b49cc0.vercel.app",
    siteName: "Careersure SSC GD",
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: "Careersure SSC GD Exam Prep Ad Campaign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careersure SSC GD Exam Prep Campaign",
    description:
      "See the Careersure SSC GD Exam Prep ad video, program features, and success stories. Enroll for the March 2025 cohort.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-transparent text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
