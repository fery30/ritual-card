import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Ritual Identity Card",
  description:
    "Kartu identitas on-chain untuk Ritual Testnet — mint, tampilkan, dan bagikan identitas Anda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${dmSerif.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
