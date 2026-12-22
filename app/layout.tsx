import "./globals.css";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Navbar from "./components/Navbar";
import { siteUrl } from "./site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Lukman Norhakim | PHP Laravel Developer",
  description: "Portfolio of Lukman Norhakim Zainal: PHP and Laravel applications, APIs, automation and data projects.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lukman Norhakim | PHP Laravel Developer",
    description: "Portfolio of Lukman Norhakim Zainal: PHP and Laravel applications, APIs, automation and data projects.",
    url: "/",
    siteName: "Lukman Norhakim",
    locale: "en_MY",
    type: "website",
    images: [
      {
        url: "/profile.jpg",
        alt: "Lukman Norhakim Zainal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lukman Norhakim | PHP Laravel Developer",
    description: "Portfolio of Lukman Norhakim Zainal: PHP and Laravel applications, APIs, automation and data projects.",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
