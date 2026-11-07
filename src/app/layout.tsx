import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Drastly Studio",
    template: "%s · Drastly Studio",
  },
  description:
    "A literary house for those who live through language — Drastly Studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ebGaramond.variable} ${ebGaramond.className} relative min-h-screen text-ink antialiased`}
      >
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
