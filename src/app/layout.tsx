// Tüm sayfaların ortak iskeleti: üst menü ve içerik alanı.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const bodyFont = Atkinson_Hyperlegible({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-body",
});

const displayFont = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Etkinlik Kayıt",
  description: "Etkinlik oluşturma, katılımcı kaydı ve check-in uygulaması",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="site-title">
            <span className="site-mark" aria-hidden="true" />
            Etkinlik Kayıt
          </Link>
          <Link href="/events/new" className="button button--light">
            Yeni etkinlik
          </Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
