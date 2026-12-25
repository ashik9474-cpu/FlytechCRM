import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookingDrawerProvider } from "@/components/BookingDrawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flytech TravelERP — B2B Aviation & Travel Portal",
  description:
    "Exclusive B2B aviation fares, Hajj & Umrah packages, global visas, OTB, attestation, and visa stamping by Flytech.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col">
        <BookingDrawerProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </BookingDrawerProvider>
      </body>
    </html>
  );
}
