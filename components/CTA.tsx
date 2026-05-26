"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Shield } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-20 px-6 border-t border-border overflow-hidden">
      <div className="absolute inset-0 bg-dots-pattern bg-dots opacity-40 pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="relative max-w-3xl mx-auto bg-line-gradient rounded-3xl p-8 md:p-12 text-white shadow-pop overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-sun-300/30 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-pop-pink/30 blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold mb-5">
            ¥80,000 〜 / 納期 1〜2 週間
          </div>
          <h2 className="font-display text-2xl md:text-4xl font-extrabold tracking-tight mb-3 leading-snug">
            あなたの業種に合わせて、
            <br />
            こんな Bot を作ります 🚀
          </h2>
          <p className="text-white/85 mb-7 max-w-xl text-sm md:text-base leading-relaxed">
            業種・想定会話・必要な連携機能をヒアリング → プロンプト設計 → 実装・デプロイまで一気通貫。
            まずは 30 分の無料相談からどうぞ。
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 mb-6">
            <a
              href="https://corporate-lp-nextjs.vercel.app/#contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-bg-chat text-line-700 px-5 py-2.5 rounded-full font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              ご相談はこちら（3 サイト経由）
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="flex items-start gap-2 text-xs text-white/80 leading-relaxed border-t border-white/20 pt-4">
            <Shield className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>
              ご相談はランサーズ・ココナラ・CrowdWorks のいずれかでお受けします。
              本人確認済・2 段階認証有効で安全に運用しています。
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
