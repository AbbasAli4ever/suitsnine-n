import type { Metadata } from "next";
import { Inter, Libre_Caslon_Text, Unbounded, Open_Sans } from "next/font/google";
import "./globals.css";
import AOSInit from "@/components/AOSInit";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const libreCaslon = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-caslon",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-unbounded",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Suitsnine - Payment Recovery Solutions",
  description: "Suitsnine helps businesses recover lost payments efficiently and effectively.",
  icons: {
    icon: "/suitfav.png",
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
        className={`${inter.variable} ${libreCaslon.variable} ${unbounded.variable} ${openSans.variable}`}
      >
        <AOSInit />
        <Navbar />
        {children}
      </body>
    </html>
  );
}