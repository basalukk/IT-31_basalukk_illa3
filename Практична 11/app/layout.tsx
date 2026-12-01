import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shop IT-31",
  description: "Навчальний інтернет-магазин на Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>
        <header>
          <nav>
            <strong>Shop IT-31</strong>
            <div>
              <Link href="/">Головна</Link>
              <Link href="/catalog">Каталог</Link>
              <Link href="/form">Замовлення</Link>
            </div>
          </nav>
        </header>

        <main>{children}</main>

        <footer>© 2026 Shop IT-31. Навчальний проєкт.</footer>
      </body>
    </html>
  );
}
