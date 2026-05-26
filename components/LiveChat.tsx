"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "bot"; text: string; id: number };

type Persona = {
  key: string;
  name: string;
  emoji: string;
  badge: string;
  greeting: string;
  color: string;
  rules: { match: RegExp; reply: string | ((m: string) => string) }[];
  fallback: string[];
  suggestions: string[];
};

const PERSONAS: Persona[] = [
  {
    key: "salon",
    name: "美容室「BLOOM」予約 Bot",
    emoji: "💇‍♀️",
    badge: "美容室",
    color: "bg-pop-pink",
    greeting:
      "BLOOM へようこそ🌸 ご予約・お問い合わせ承ります。「明日◯時空いてる？」のようにお気軽にどうぞ。",
    suggestions: ["明日17時空いてる？", "営業時間は？", "カットの料金は？", "場所はどこ？"],
    rules: [
      {
        match: /(予約|空き|空いて|何時)/,
        reply:
          "ご連絡ありがとうございます😊 ご希望の日時を教えていただけますか？\n例: 「明日17時」「土曜午後」など。施術内容も合わせてどうぞ🌿",
      },
      {
        match: /(明日|あした)/,
        reply:
          "明日のご予約ですね！本日 18:00 までにお返事いただけると確実にお取りできます。施術メニュー（カット / カラー / トリートメント等）も教えてください✨",
      },
      {
        match: /(カット|cut)/,
        reply:
          "カットは ¥4,800〜（指名 ¥1,000 増し）です。所要 60 分。シャンプー・ブロー込みで仕上げます🌸",
      },
      {
        match: /(カラー|color)/,
        reply:
          "カラーは ¥7,800〜、トリートメント込みで ¥9,800〜。所要 90〜120 分です。色味のご希望があればお伝えください🎨",
      },
      {
        match: /(料金|値段|価格|いくら)/,
        reply:
          "主なメニュー価格はこちらです:\n・カット ¥4,800〜\n・カラー ¥7,800〜\n・パーマ ¥8,500〜\n・トリートメント ¥3,500〜\n初回ご来店の方は 20% OFF キャンペーン中です💐",
      },
      {
        match: /(営業時間|何時から|何時まで|オープン|定休)/,
        reply:
          "営業時間: 平日 10:00 - 21:00 / 土日祝 9:00 - 20:00\n定休日: 火曜日です🌙",
      },
      {
        match: /(場所|住所|アクセス|どこ)/,
        reply:
          "〒150-0001 東京都渋谷区神宮前 X-X-X BLOOM ビル 3F です。表参道駅 A2 出口から徒歩 4 分🚶‍♀️",
      },
      {
        match: /(ありがと|サンキュー|thanks)/,
        reply: "こちらこそ、ご利用ありがとうございます🌸 またのご来店をお待ちしております！",
      },
    ],
    fallback: [
      "お問い合わせの内容をもう少し詳しく教えていただけますか？😊",
      "「予約」「料金」「営業時間」「場所」などキーワードでお気軽にどうぞ🌸",
    ],
  },
  {
    key: "saas",
    name: "SaaS サポート Bot",
    emoji: "💻",
    badge: "SaaS",
    color: "bg-pop-sky",
    greeting:
      "こんにちは！プロダクトの使い方や請求についてサポートします。お困りごとを教えてください 🤝",
    suggestions: ["請求書のダウンロード方法", "パスワード忘れた", "プラン変更したい", "API キーの発行"],
    rules: [
      {
        match: /(請求書|invoice|領収)/,
        reply:
          "請求書は以下の手順でダウンロードできます:\n1. 右上アイコン → 「お支払い」\n2. 「請求履歴」タブ\n3. ご希望の月の右側の「PDF」ボタン\n管理者権限が必要なのでご注意ください📄",
      },
      {
        match: /(パスワード|password|ログインできない)/,
        reply:
          "パスワードリセットは https://app.example.com/reset から。リセットメールが届かない場合は、迷惑メールフォルダもご確認ください🔑",
      },
      {
        match: /(プラン|アップグレード|変更|解約)/,
        reply:
          "プラン変更は管理者権限が必要です。アカウント設定 →「プラン」から切替可能。\n月途中の変更は日割り計算され、次回請求に反映されます💳",
      },
      {
        match: /(api|エーピーアイ|連携)/,
        reply:
          "API キーは Settings → Developer → API Keys から発行できます。読み取り専用 / フルアクセスの 2 種類があり、用途で使い分けてください🔌",
      },
      {
        match: /(料金|価格|プラン.*いくら)/,
        reply:
          "現在のプラン:\n・Starter ¥4,800/月 (5 ユーザー)\n・Team ¥9,800/月 (20 ユーザー)\n・Enterprise 別途お見積もり\n年間契約で 2 ヶ月分無料です📊",
      },
      {
        match: /(エラー|error|バグ|動かない|落ちる)/,
        reply:
          "エラーが発生しているのですね、申し訳ありません。\n以下を教えていただけますか？\n• 発生時刻\n• 操作内容\n• エラーメッセージ（あれば）\nスクショもあると確認が早くなります🛠",
      },
      {
        match: /(ありがと|thanks|助か)/,
        reply: "解決できてよかったです！他にもご不明点があればお気軽にお声がけください💬",
      },
    ],
    fallback: [
      "ご質問内容をもう少し具体的に教えていただけますか？「請求書」「パスワード」「プラン」「API」などのキーワードが便利です。",
      "サポートチームに転送することもできます。「人に繋いで」とお書きください🤝",
    ],
  },
  {
    key: "construction",
    name: "工務店「平穏設計」受付 Bot",
    emoji: "🏠",
    badge: "工務店",
    color: "bg-pop-peach",
    greeting:
      "平穏設計へようこそ🏡 新築・リフォーム・お見積もりのご相談を承ります。お気軽にどうぞ。",
    suggestions: ["新築見積もりお願い", "リフォーム相談", "施工事例を見たい", "電話番号教えて"],
    rules: [
      {
        match: /(新築|建てたい|注文住宅)/,
        reply:
          "ありがとうございます！見積もりに向けて以下を教えていただけますか？\n• ご希望の坪数\n• 建設予定地（市区町村）\n• ご予算感\n• ご希望の引き渡し時期\nわかる範囲で大丈夫です🏠",
      },
      {
        match: /(リフォーム|改装|reform)/,
        reply:
          "リフォーム承ります。\n• 対象（キッチン / 浴室 / 全面 等）\n• 築年数\n• ご予算感\nを教えていただければ、概算の目安をお伝えします🔨",
      },
      {
        match: /(\d+坪|\d+万|\d{4}万|\d{2,3}\s?万)/,
        reply:
          "ご情報ありがとうございます。担当の佐藤より、本日 18:00 までに改めて詳細プランをご連絡いたします。\nお急ぎの場合は 045-XXX-XXXX もご利用ください📞",
      },
      {
        match: /(施工事例|実績|ポートフォリオ|過去)/,
        reply:
          "施工事例は https://heion-design.example/works でご覧いただけます。和モダン・北欧スタイルなど、テーマ別に掲載しています🏡",
      },
      {
        match: /(電話|TEL|連絡先|お電話)/,
        reply:
          "電話番号: 045-XXX-XXXX\n受付時間: 平日 9:00 - 18:00 (土日は LINE のみ対応)\nLINE は 24 時間メッセージ受付OK です📱",
      },
      {
        match: /(資料|カタログ|送って|請求)/,
        reply:
          "資料をお送りします📚 ご住所とお名前をお願いします。\n（個人情報の取り扱いは弊社プライバシーポリシーに準じます）",
      },
      {
        match: /(ありがと|よろしく|お願い)/,
        reply: "こちらこそ、よろしくお願いいたします🏡 担当より追ってご連絡いたします。",
      },
    ],
    fallback: [
      "ご相談内容をもう少し具体的に教えていただけますか？「新築」「リフォーム」「事例」「電話」などからどうぞ。",
      "お急ぎの場合は 045-XXX-XXXX へお電話くださいませ📞",
    ],
  },
];

function generateReply(text: string, persona: Persona): string {
  const trimmed = text.trim();
  for (const rule of persona.rules) {
    if (rule.match.test(trimmed)) {
      return typeof rule.reply === "function" ? rule.reply(trimmed) : rule.reply;
    }
  }
  return persona.fallback[Math.floor(Math.random() * persona.fallback.length)];
}

export default function LiveChat() {
  const [personaKey, setPersonaKey] = useState(PERSONAS[0].key);
  const persona = PERSONAS.find((p) => p.key === personaKey)!;
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: persona.greeting, id: 0 },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const idRef = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    // reset on persona change
    setMessages([{ role: "bot", text: persona.greeting, id: 0 }]);
    idRef.current = 1;
    setInput("");
    setTyping(false);
  }, [personaKey]);

  const send = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text || typing) return;
    const userMsg: Msg = { role: "user", text, id: idRef.current++ };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const replyText = generateReply(text, persona);
      const botMsg: Msg = { role: "bot", text: replyText, id: idRef.current++ };
      setMessages((m) => [...m, botMsg]);
      setTyping(false);
    }, 700 + Math.random() * 400);
  };

  const reset = () => {
    setMessages([{ role: "bot", text: persona.greeting, id: 0 }]);
    idRef.current = 1;
  };

  return (
    <section id="live-chat" className="relative py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Persona tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {PERSONAS.map((p) => (
            <button
              key={p.key}
              onClick={() => setPersonaKey(p.key)}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border transition-all",
                personaKey === p.key
                  ? "bg-line-500 text-white border-line-500 shadow-pop"
                  : "bg-white text-ink-soft border-border hover:border-line-300"
              )}
            >
              <span>{p.emoji}</span>
              {p.badge}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Phone frame chat */}
          <div className="lg:col-span-6 lg:col-start-1">
            <div className="max-w-sm mx-auto">
              <div className="phone-frame">
                {/* Top status bar */}
                <div className="bg-bg px-4 py-1.5 flex items-center justify-between text-[10px] font-bold text-ink">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <span>●●●</span>
                    <span>📶</span>
                    <span>🔋</span>
                  </div>
                </div>
                {/* Bot header */}
                <div className="bg-line-500 px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl">
                    {persona.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-white truncate">
                      {persona.name}
                    </div>
                    <div className="text-[10px] text-white/85">
                      ● オンライン · 通常 1 秒で返信
                    </div>
                  </div>
                  <button
                    onClick={reset}
                    title="会話をリセット"
                    className="text-white/80 hover:text-white p-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
                {/* Messages */}
                <div
                  ref={listRef}
                  className="bg-bg-chat px-3 py-4 space-y-3 h-[400px] overflow-y-auto"
                >
                  <AnimatePresence initial={false}>
                    {messages.map((m) => (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className={cn(
                          "flex items-end gap-1.5",
                          m.role === "user" ? "justify-end" : "justify-start"
                        )}
                      >
                        {m.role === "bot" && (
                          <div className="w-6 h-6 rounded-full bg-white border border-border flex items-center justify-center text-sm shrink-0">
                            {persona.emoji}
                          </div>
                        )}
                        <div
                          className={cn(
                            "max-w-[80%] px-3 py-2 text-xs leading-relaxed whitespace-pre-line",
                            m.role === "user"
                              ? "bg-line-500 text-white rounded-2xl rounded-br-sm"
                              : "bg-white text-ink border border-border rounded-2xl rounded-bl-sm shadow-soft"
                          )}
                        >
                          {m.text}
                        </div>
                        {m.role === "user" && (
                          <div className="w-6 h-6 rounded-full bg-sun-300 flex items-center justify-center shrink-0">
                            <User className="w-3 h-3 text-ink" />
                          </div>
                        )}
                      </motion.div>
                    ))}
                    {typing && (
                      <motion.div
                        key="typing"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-end gap-1.5 justify-start"
                      >
                        <div className="w-6 h-6 rounded-full bg-white border border-border flex items-center justify-center text-sm shrink-0">
                          {persona.emoji}
                        </div>
                        <div className="bg-white border border-border rounded-2xl rounded-bl-sm px-3 py-2.5 flex items-center gap-1">
                          <span className="typing-dot" />
                          <span className="typing-dot" />
                          <span className="typing-dot" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {/* Input */}
                <div className="bg-white border-t border-border px-3 py-2 flex items-center gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") send();
                    }}
                    placeholder="メッセージを入力..."
                    className="flex-1 bg-bg-chat rounded-full px-4 py-1.5 text-sm outline-none placeholder:text-ink-muted"
                  />
                  <button
                    onClick={() => send()}
                    disabled={!input.trim() || typing}
                    className={cn(
                      "w-9 h-9 rounded-full flex items-center justify-center transition-colors",
                      input.trim() && !typing
                        ? "bg-line-500 hover:bg-line-600 text-white"
                        : "bg-bg-chat text-ink-muted cursor-not-allowed"
                    )}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Explanation + Suggestions */}
          <div className="lg:col-span-6 space-y-4">
            <div className="pop-card p-5 md:p-6">
              <div className="badge-pop bg-line-50 text-line-700 mb-3">
                Try saying...
              </div>
              <h3 className="font-display text-xl font-extrabold text-ink mb-3">
                試してみる質問例 💬
              </h3>
              <p className="text-sm text-ink-soft mb-4">
                クリックでそのまま送信できます。ペルソナを切り替えるとシナリオごとの応答が変わります。
              </p>
              <div className="flex flex-wrap gap-2">
                {persona.suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-xs bg-line-50 hover:bg-line-100 text-line-700 border border-line-200 px-3 py-1.5 rounded-full font-medium transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="pop-card p-5 md:p-6 bg-sun-200/50 border-sun-300">
              <div className="badge-pop bg-white text-ink mb-3 border border-border">
                ⚠️ デモ版について
              </div>
              <p className="text-sm text-ink leading-relaxed">
                このデモは <strong>キーワードマッチ式</strong> の簡易版です。
                <br />
                実装版は <strong>Claude API（または ChatGPT API）</strong> を呼び出し、
                <strong> 文脈を理解した自然な対話</strong>を行います。
                プロンプトを設計することで、口調・キャラクター・対応範囲を自由にカスタムできます。
              </p>
            </div>

            <div className="pop-card p-5 md:p-6">
              <div className="badge-pop bg-pop-pink/20 text-pop-pink mb-3 border border-pop-pink/30">
                Customizable
              </div>
              <h3 className="font-display text-xl font-extrabold text-ink mb-3">
                ご依頼時にカスタムできる項目
              </h3>
              <ul className="space-y-2 text-sm text-ink-soft">
                {[
                  ["💬", "口調・キャラクター", "「タメ口の店長」「丁寧な秘書」など"],
                  ["📅", "外部サービス連携", "Google Calendar / 予約 DB / 在庫 API"],
                  ["🎨", "リッチメニュー", "LINE 公式アカウントの画像メニューも込み"],
                  ["📊", "管理画面 (任意)", "会話ログ閲覧 / 統計 / プロンプト編集"],
                ].map(([icon, title, desc]) => (
                  <li key={title} className="flex items-start gap-2.5">
                    <span className="text-base shrink-0">{icon}</span>
                    <span>
                      <strong className="text-ink">{title}</strong>
                      <span className="text-ink-muted"> — {desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
