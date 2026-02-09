import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
});

export const metadata: Metadata = {
  title: "LEFUL College（リフルカレッジ） | 強度行動障害・行動援護の研修",
  description:
    "大和市・県央エリアで受講しやすい強度行動障害・行動援護の支援研修。事例→アセスメント→支援手順の組み立てまで、現場で使える形を身につけます。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSans.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
