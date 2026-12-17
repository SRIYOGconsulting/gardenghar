import { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FloatingButtons from "@/components/FloatingButtons/FloatingButtons";
import PopUp from "@/components/PopUp/PopUp";

export const metadata: Metadata = {
  metadataBase: new URL("https://gulfgardening.com"),
  title: "Gulf Gardening | Gardening Services in Dubai, United Arab Emirates",
  description:
    "Gulf Gardening offers gardening, landscaping and plant care services in Dubai, United Arab Emirates. Book a service today.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Gulf Gardening",
    title: "Gulf Gardening | Gardening Services in Dubai",
    description:
      "Professional gardening, landscaping and plant care services in Dubai, United Arab Emirates.",
    url: "/",
    images: [
      {
        url: "/images/OG/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Gulf Gardening - professional gardening and landscaping services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gulf Gardening | Gardening Services in Dubai",
    description:
      "Professional gardening, landscaping and plant care services in Dubai, United Arab Emirates.",
    images: [
      {
        url: "/images/OG/og-image.jpg",
        alt: "Gulf Gardening - professional gardening and landscaping services",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-64x64.png", sizes: "64x64", type: "image/png" },
    ],
    apple: { url: "/favicon/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/favicon/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#1f4d2b",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
    return (
        <html lang="en">
          <body>
            <PopUp />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <FloatingButtons />
          </body>
        </html>
    );
}
