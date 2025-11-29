import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  weight: ["400", "500", "700"]
});

export const metadata: Metadata = {
  title: "Fujinコンテンツ先行案内リスト",
  description: "質の高い情報を、いち早くお届けします。登録して限定情報を受け取りましょう。",
  openGraph: {
    title: "Fujinコンテンツ先行案内リスト",
    description: "質の高い情報を、いち早くお届けします。",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fujinコンテンツ先行案内リスト",
      },
    ],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fujinコンテンツ先行案内リスト",
    description: "質の高い情報を、いち早くお届けします。",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.variable} ${notoSansJP.variable} font-sans antialiased bg-[#0a0a12] text-white`}>
        {children}
      </body>
    </html>
  );
}
