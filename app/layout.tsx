import type { Metadata } from "next";
import { Inter, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerif = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Claude API 搭載 LINE Bot 実例 | PeaceCraft",
  description:
    "FastAPI + LINE Messaging API + Claude API で構築する LINE 公式アカウント Bot。FAQ・予約・業務サポート Bot へ展開可能な実例。PeaceCraft の AI チャットボット実装。",
  openGraph: {
    title: "Claude API 搭載 LINE Bot 実例 | PeaceCraft",
    description:
      "Claude が自然な日本語で応答する LINE Bot。FAQ・予約・業務サポートをカスタム実装。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSerif.variable}`}
    >
      <body className="bg-bg text-ink antialiased">{children}</body>
    </html>
  );
}
