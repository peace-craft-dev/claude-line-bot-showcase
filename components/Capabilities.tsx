"use client";

import { motion } from "framer-motion";

const items = [
  {
    emoji: "🤖",
    title: "24 時間自動応答",
    body: "夜中も土日も Bot がお客様の質問に対応。CS の負担を 70% 軽減。",
    color: "bg-line-100 border-line-200",
  },
  {
    emoji: "⚡",
    title: "平均 2 秒で返信",
    body: "Claude API の高速応答 + プロンプト最適化で待たせない。",
    color: "bg-sun-200/60 border-sun-300",
  },
  {
    emoji: "🧠",
    title: "文脈を理解",
    body: "シナリオ Bot と違い「前の質問の続き」を踏まえて答える。",
    color: "bg-pop-mint/30 border-pop-mint/50",
  },
  {
    emoji: "🔌",
    title: "業務 API と連携",
    body: "予約 / 在庫 / CRM などを参照して具体的な回答が可能。",
    color: "bg-pop-sky/30 border-pop-sky/50",
  },
  {
    emoji: "🛡",
    title: "署名検証で安心",
    body: "X-Line-Signature 検証でなりすまし防止。OWASP 監査済み。",
    color: "bg-pop-peach/30 border-pop-peach/60",
  },
  {
    emoji: "🚀",
    title: "デプロイ込み",
    body: "Vercel / Cloud Run / Railway に運用可能な状態まで構築。",
    color: "bg-pop-pink/20 border-pop-pink/40",
  },
];

export default function Capabilities() {
  return (
    <section className="relative py-16 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="badge-pop bg-line-50 text-line-700 mb-3">
            Capabilities
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-ink">
            この Bot ができること 🎯
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`rounded-3xl border p-5 ${it.color}`}
            >
              <div className="text-3xl mb-3">{it.emoji}</div>
              <h3 className="font-bold text-base text-ink mb-1">{it.title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{it.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
