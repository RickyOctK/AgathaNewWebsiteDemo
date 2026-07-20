import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading", weight: ["600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: "Agatha Retnosari", template: "%s — Agatha Retnosari" },
  description: "Website resmi Agatha Retnosari — Bendahara DPC PDI Perjuangan Kota Surabaya. Melayani dengan hati, bekerja untuk rakyat.",
  openGraph: {
    title: "Agatha Retnosari",
    description: "Bendahara DPC PDI Perjuangan Kota Surabaya",
    url: "https://agatharetnosari.com",
    siteName: "Agatha Retnosari",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="font-body text-brand-charcoal bg-brand-cream antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
