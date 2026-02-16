import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bliss Weddings SG | 幸福婚礼 — Your Dream Day, Perfectly Crafted",
  description: "Singapore's premier AI-powered wedding planning service. From intimate gatherings to grand celebrations, we craft your perfect day.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
