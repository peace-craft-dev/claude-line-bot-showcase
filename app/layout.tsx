import type { Metadata } from "next";
import { Inter, M_PLUS_Rounded_1c } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const rounded = M_PLUS_Rounded_1c({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-rounded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Claude LINE Bot｜PeaceCraft Live Demo",
  description:
    "実際にメッセージを送って、Claude API 風の応答を体験できる LINE Bot 実装のライブデモ。PeaceCraft のチャットボット制作実例。",
  openGraph: {
    title: "Claude LINE Bot｜PeaceCraft Live Demo",
    description:
      "LINE Bot に質問してみよう。3 種類のペルソナで応答を切替できる、PeaceCraft 製ライブデモ。",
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
      className={`${inter.variable} ${rounded.variable}`}
    >
      <body className="bg-bg text-ink antialiased">{children}</body>
    </html>
  );
}
