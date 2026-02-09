# LEFUL College（リフルカレッジ）

強度行動障害・行動援護の支援研修を案内するLPサイトです。

---

## Cursor での作業手順

### ① LPの本体フォルダを開く

- **フォルダ**: `C:\Users\user\Desktop\lifull-college`
- `package.json` が見える場所（Next.js のルート）になるように開く

**開き方**: ファイル → フォルダーを開く → `lifull-college` を選択

### ② ターミナルを開く

- **ショートカット**: `Ctrl + ``（バッククォート）
- または: メニュー「ターミナル」→「新しいターミナル」

---

## セットアップ

```bash
npm install
```

## 開発サーバー

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## ビルド

```bash
npm run build
npm start
```

---

## 構成

- **Next.js 15** + App Router
- **TypeScript**
- **Tailwind CSS 4**

## 主な機能

- ヒーロー: 背景画像 + ガラス調テキスト + 写真3枚並び
- 受講生50人突破！バッジ
- お悩みセクション: 切り抜き写真が横からスライドイン（`/photos/cutout/worries.png`）
