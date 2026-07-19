import type { Metadata } from "next";
import { Inter, Poppins, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Mino's Cafe | Authentic Korean Food in Bhilai",
  description: "A premium cafe experience offering authentic Korean food, coffee, and more in Bhilai, Chhattisgarh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${outfit.variable} dark antialiased scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-brand-bg text-brand-text selection:bg-brand-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
