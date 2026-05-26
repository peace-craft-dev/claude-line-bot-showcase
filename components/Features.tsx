"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const features = [
  {
    title: "LINE Webhook 署名検証",
    body: "X-Line-Signature ヘッダで改ざん検知。なりすまし防止。",
  },
  {
    title: "Claude API プロンプト設計",
    body: "業種・キャラクター・口調をカスタム。NG 応答ガード付き。",
  },
  {
    title: "会話履歴・コンテキスト管理",
    body: "セッション単位で会話の流れを保持。前の質問を踏まえた応答。",
  },
  {
    title: "外部 API 連携（カスタム）",
    body: "Google Calendar・予約 DB・在庫システム等と連携可能。",
  },
  {
    title: "リッチメニュー対応",
    body: "LINE のリッチメニュー設計・画像作成までワンストップ。",
  },
  {
    title: "管理画面（オプション）",
    body: "会話ログ閲覧・プロンプト編集・統計レポート（追加見積もり）。",
  },
  {
    title: "セキュリティ準拠",
    body: "API キーは環境変数管理。OWASP Top 10 監査。PII の取り扱いも個別契約で明記。",
  },
  {
    title: "デプロイ込み",
    body: "顧客アカウントでの Vercel / Cloud Run デプロイまでセット。固定 URL を LINE Webhook に登録。",
  },
];

export default function Features() {
  return (
    <section className="relative py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.2em] text-wood-600 uppercase mb-3">
            Features
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink">
            標準で含まれる <span className="text-gradient">8 つの機能</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="border-warm p-4 md:p-5 flex items-start gap-3"
            >
              <Check className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm text-ink mb-1">
                  {f.title}
                </h3>
                <p className="text-xs text-ink-soft leading-relaxed">
                  {f.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
