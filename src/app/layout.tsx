import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";

/**
 * Fonts are loaded with `next/font` so they are self-hosted, preloaded and
 * never cause layout shift. Each one is exposed as a CSS variable that the
 * Tailwind config (fontFamily.body / fontFamily.heading) reads.
 */
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aminu Daniel - UI/UX Designer & Web Developer",
  description:
    "AOD  DANIEL (Aminu Daniel) designs and builds user-friendly, high-performing websites for startups and small businesses — from UI/UX design to deployed code.",
  icons: {
    icon: "/assets/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/css/fontawesome-5.14.0.min.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/css/flaticon.min.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
