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
  metadataBase: new URL("https://kyg.co.in"),
  title: {
    default: "kyg.co.in · the genetic-testing help centre",
    template: "%s · kyg.co.in",
  },
  description:
    "Plain-language answers to the questions people actually ask about genetic testing - how it works, what it can and can't tell you, what your results mean, and how to think about cost, privacy, and next steps. No jargon, no selling. Free for everyone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
