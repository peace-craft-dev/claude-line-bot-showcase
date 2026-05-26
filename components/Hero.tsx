"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-12 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-dots-pattern bg-dots opacity-70 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_30%,#000_50%,transparent_100%)]" />
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-line-100 blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute top-40 left-10 w-60 h-60 rounded-full bg-sun-200 blur-3xl opacity-40 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="badge-pop bg-line-50 text-line-700 border border-line-200 mb-5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          PeaceCraft Live Demo · Showcase #2
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-5 text-ink"
        >
          話しかけてみて、
          <br />
          <span className="text-line-gradient">本物の Bot が応答する。</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="text-base md:text-lg text-ink-soft max-w-2xl leading-relaxed mb-6"
        >
          下のチャットに自由に入力してください。「予約したい」「営業時間は？」「料金教えて」など、
          実際に LINE Bot として運用したときの会話を、3 種類のペルソナで体験できます。
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-2 text-xs text-ink-muted"
        >
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          スクロールしてチャットを試す
        </motion.div>
      </div>
    </section>
  );
}
