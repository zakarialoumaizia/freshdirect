import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FreshDirect - منتجات طازجة مباشرة من الموردين",
  description: "منصة FreshDirect هي السوق الإلكتروني الأول لربط الموردين بالمشترين. اكتشف خضروات، فواكه، لحوم، ومنتجات طازجة بأسعار تنافسية مع توصيل سريع.",
  keywords: "منتجات طازجة, خضروات, فواكه, لحوم, ألبان, سوق إلكتروني, توصيل, موردين",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className={`${cairo.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
