"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-hero-bg">
      <div className="absolute inset-0 bg-grid-warm bg-grid-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_50%,transparent_100%)] opacity-70" />
      <div className="absolute inset-0 bg-radial-warm" />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-warm text-xs text-sage-700 mb-6"
        >
          <Bot className="w-3.5 h-3.5 text-wood-500" />
          Showcase #2 — AIチャットボット / LINE Bot
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] mb-6 text-ink"
        >
          <span className="text-gradient">Claude</span> が応答する、
          <br />
          自然な LINE Bot。
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-lg md:text-xl text-ink-soft max-w-2xl mb-10 leading-relaxed"
        >
          LINE 公式アカウントに <span className="text-ink font-medium">Claude API</span> を組み込み、
          FAQ・予約受付・業務サポートを 24 時間自動応答。
          シナリオベース Bot では実現できない、自然な日本語で会話します。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="grid grid-cols-3 gap-3 md:gap-6 max-w-2xl mb-10"
        >
          {[
            { v: "24h", l: "自動応答" },
            { v: "2 秒", l: "平均応答時間" },
            { v: "¥80,000〜", l: "実装費用" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-2xl md:text-3xl font-semibold text-gradient mb-1">
                {s.v}
              </div>
              <div className="text-xs text-ink-muted">{s.l}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <a
            href="https://corporate-lp-nextjs.vercel.app/#contact"
            className="inline-flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white px-6 py-3 rounded-lg font-medium shadow-glow transition-colors"
          >
            同じものを作る（¥80,000〜）
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#demo"
            className="inline-flex items-center justify-center gap-2 bg-white border border-border hover:border-sage-300 text-ink px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Sparkles className="w-4 h-4 text-wood-500" />
            会話デモを見る
          </a>
        </motion.div>
      </div>
    </section>
  );
}
