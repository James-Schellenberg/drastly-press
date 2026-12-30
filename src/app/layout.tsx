import type { Metadata, Viewport } from "next";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const siteUrl = "https://drastly.press";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2f2c2a",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Drastly Press",
    template: "%s · Drastly Press",
  },
  description:
    "Drastly Press — books and objects from the house, open for preorder.",
  openGraph: {
    title: "Drastly Press",
    description: "New chapters to unfold.",
    url: siteUrl,
    siteName: "Drastly Press",
    images: [
      {
        url: "/brand/og-teaser.jpg?v=teaser2",
        width: 1200,
        height: 630,
        alt: "Drastly Press",
        type: "image/jpeg",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drastly Press",
    description: "New chapters to unfold.",
    images: ["/brand/og-teaser.jpg?v=teaser2"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-dvh bg-charcoal text-ink antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
