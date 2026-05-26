"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "bot"; text: string };

const scenarios: {
  key: string;
  title: string;
  badge: string;
  messages: Message[];
}[] = [
  {
    key: "faq",
    title: "FAQ Bot — 美容室",
    badge: "FAQ",
    messages: [
      { role: "user", text: "明日の17時って空いてますか？" },
      {
        role: "bot",
        text: "ご連絡ありがとうございます😊 明日（金）17時は前後30分まで空きがございます。施術内容は何をご希望でしょうか？",
      },
      { role: "user", text: "カットとカラーです" },
      {
        role: "bot",
        text: "承知しました！カット＋カラーは目安2時間半ですので、17:00 START でラストのご案内になります。よろしければご予約フォームをお送りしますね 🌿",
      },
    ],
  },
  {
    key: "support",
    title: "業務サポート — SaaS",
    badge: "Support",
    messages: [
      { role: "user", text: "請求書のダウンロード方法を教えて" },
      {
        role: "bot",
        text: "請求書は以下の手順でダウンロードできます：\n\n1. 右上のアイコン → 「お支払い」\n2. 「請求履歴」タブ\n3. ご希望の月の右側にある「PDF」ボタン\n\nうまくいかない場合は管理者権限の有無もご確認ください。",
      },
      { role: "user", text: "管理者権限ってどうやって確認するの？" },
      {
        role: "bot",
        text: "アカウント設定 → 「メンバー」一覧で、ご自身の名前の横に「Admin」のバッジがあれば管理者です。バッジが無い場合は、社内のオーナー権限の方にご相談ください。",
      },
    ],
  },
  {
    key: "intake",
    title: "問い合わせ受付 — 工務店",
    badge: "Intake",
    messages: [
      { role: "user", text: "新築見積もりお願いしたいです" },
      {
        role: "bot",
        text: "ありがとうございます！見積もりのために、よろしければ以下を教えていただけますか？\n\n• ご希望の坪数の目安\n• 建設予定地（市区町村）\n• 予算感のレンジ\n\nわかる範囲で大丈夫です 🏠",
      },
      { role: "user", text: "30坪、横浜市、3000万くらい希望" },
      {
        role: "bot",
        text: "ありがとうございます。30坪 / 横浜市 / 3,000万円台ですね。担当の佐藤より、本日18時までに改めて詳細プランをご連絡いたします。お急ぎの場合は 045-XXX-XXXX もご利用ください。",
      },
    ],
  },
];

export default function ChatDemo() {
  const [active, setActive] = useState(scenarios[0].key);
  const current = scenarios.find((s) => s.key === active)!;

  return (
    <section id="demo" className="relative py-20 md:py-28 px-6 bg-bg-soft">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[0.2em] text-wood-600 uppercase mb-3">
            Live Conversation Demo
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink mb-3">
            実際の <span className="text-gradient">会話イメージ</span>
          </h2>
          <p className="text-ink-soft max-w-2xl mx-auto">
            業種・用途に応じてプロンプトをカスタムし、Bot のキャラクター・口調・応答ルールを調整できます。
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {scenarios.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                active === s.key
                  ? "bg-sage-600 text-white border-sage-600 shadow-glow"
                  : "bg-white text-ink-soft border-border hover:border-sage-300"
              )}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Phone-frame chat */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-md mx-auto"
        >
          <div className="rounded-3xl border border-border-strong bg-white shadow-card overflow-hidden">
            {/* phone header */}
            <div className="bg-sage-50 border-b border-sage-100 px-5 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-sage-gradient flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-ink">
                  PeaceCraft Bot
                </div>
                <div className="text-[10px] text-sage-700">
                  {current.badge} · オンライン
                </div>
              </div>
            </div>

            {/* messages */}
            <div className="bg-[#f7f6f1] p-4 space-y-3 min-h-[380px]">
              {current.messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.12 }}
                  className={cn(
                    "flex items-end gap-2",
                    m.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {m.role === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-sage-gradient flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[78%] px-3.5 py-2 text-sm leading-relaxed whitespace-pre-line",
                      m.role === "user"
                        ? "bg-sage-500 text-white rounded-2xl rounded-br-sm"
                        : "bg-white text-ink border border-border rounded-2xl rounded-bl-sm"
                    )}
                  >
                    {m.text}
                  </div>
                  {m.role === "user" && (
                    <div className="w-7 h-7 rounded-full bg-wood-100 border border-wood-200 flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5 text-wood-700" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* footer */}
            <div className="bg-white border-t border-border px-4 py-3 flex items-center gap-2">
              <div className="flex-1 bg-bg-warm rounded-full px-4 py-2 text-sm text-ink-muted">
                メッセージを入力...
              </div>
              <button
                disabled
                className="w-9 h-9 rounded-full bg-sage-600 text-white flex items-center justify-center opacity-60"
              >
                ↑
              </button>
            </div>
          </div>
          <p className="text-center text-xs text-ink-muted mt-4">
            ※ 上記は実装イメージのデモ表示です。実際の LINE 公式アカウントに組み込んだ場合は、LINE の標準 UI で動作します。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
