"use client";

import { motion } from "framer-motion";
import { HelpCircle, Calendar, Building2, MessageSquare } from "lucide-react";

const cases = [
  {
    icon: HelpCircle,
    title: "FAQ Bot",
    body: "よくある質問への 24 時間自動応答。CS の一次対応負荷を 70% 削減した実績。",
  },
  {
    icon: Calendar,
    title: "予約受付 Bot",
    body: "美容室・整体・歯科・コンサル等の予約を LINE で完結。Google Calendar 連携も可能。",
  },
  {
    icon: Building2,
    title: "業務サポート Bot",
    body: "社内 FAQ・申請手続き・SaaS 使い方ガイドを自然な会話で案内。",
  },
  {
    icon: MessageSquare,
    title: "見込み顧客の一次受付",
    body: "問い合わせ内容を会話形式でヒアリング → 担当者にエスカレーション。",
  },
];

export default function UseCases() {
  return (
    <section className="relative py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.2em] text-wood-600 uppercase mb-3">
            Use Cases
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink">
            こんな <span className="text-gradient">Bot</span> が作れます
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border-warm p-5 md:p-6"
            >
              <div className="w-10 h-10 rounded-lg bg-sage-50 border border-sage-100 flex items-center justify-center mb-4">
                <c.icon className="w-5 h-5 text-sage-600" />
              </div>
              <h3 className="font-semibold text-base text-ink mb-2">{c.title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{c.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
