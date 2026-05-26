# Showcase #2 — Claude API 搭載 LINE Bot

> PeaceCraft のサンプル実例ショーケースサイト

AI チャットボット（FastAPI + LINE Messaging API + Claude API）の **実例紹介サイト** です。

## 公開 URL

https://claude-line-bot-showcase.vercel.app/

## このサイトの目的

PeaceCraft が請け負う「AI チャットボット / LINE Bot」案件で、実際にどんな会話ができるかを **インタラクティブなチャット UI デモ + ユースケース** で示します。元のソースコードリポジトリは別途公開: [claude-line-bot](https://github.com/peace-craft-dev/claude-line-bot)

## セクション構成

1. **Hero** — Claude 応答の自然さ + 24h・2 秒・¥80,000〜 の指標
2. **Live Conversation Demo** — 3 シナリオ（FAQ・サポート・問い合わせ受付）をスマホ風 UI で切替表示
3. **Use Cases** — 4 つの典型ユースケース
4. **Architecture** — LINE → Webhook → FastAPI → Claude の構成図 + 3 つのデプロイ先
5. **Features** — 標準で含まれる 8 機能
6. **CTA** — 無料相談 / メール相談

## 技術スタック

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion（アニメーション）
- lucide-react（アイコン）

## ローカル起動

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

**PeaceCraft** — AI Native Development で、あなたの業務に平穏を。
