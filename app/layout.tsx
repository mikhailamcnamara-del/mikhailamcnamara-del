import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bodyFont = localFont({
  src: "../public/fonts/space-grotesk.woff2",
  variable: "--font-body",
  weight: "400 700",
  display: "swap",
});

const displayFont = localFont({
  src: "../public/fonts/fraunces.woff2",
  variable: "--font-display",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mikhaila McNamara · Portfolio",
  description: "The portfolio of Mikhaila McNamara.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>{children}</body>
    </html>
  );
}
