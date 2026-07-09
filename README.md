# PRESS 58 — デモサイト（実写真・マルチページ版）

沖縄・那覇のスマッシュバーガー店（架空）の営業用デモ。
2026-07-08 に単一ページ（自作SVG）から、**本物の写真を主役にした複数ページ構成**へ再構築。

- スタック: React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + framer-motion + **react-router-dom 7**
- 写真: Unsplash（Unsplash License）。`public/assets/photos/` にローカル保存（ASSETS.md）
- 旧単一ページ版は `.backup-singlepage/` に退避

## コマンド

```bash
npm install
npm run dev      # 開発サーバー（http://localhost:5185 想定）
npm run build    # 型チェック + 本番ビルド → dist/
npm run preview
```
※ node は PATH 未設定。`set PATH=C:\Program Files\nodejs;%PATH%` が必要。

## ページ構成（ルート）

| ルート | ページ | 役割 / 温度 |
|---|---|---|
| `/` | Home | ブランド第一印象。写真フルブリードのHero＋Marquee（最も強い・短い） |
| `/menu` | Menu | 看板4つ＋Sides/Drinks/Add-ons（グラフィック性が高い） |
| `/menu/:slug` | MenuDetail | 商品が主役。4ページ、各ページで見た目を変える |
| `/the-press` | ThePress | スマッシュの作り方。工程を実写で（熱量高め） |
| `/about` | About | なぜ4種/なぜスマッシュ/なぜ自家製ソース（静か） |
| `/visit` | Visit | 住所・時間・席・駐車・混雑・地図・FAQ（実用的） |
| `/order` | Order | 動くデモ注文（シンプル。実注文はしない） |
| `*` | NotFound | 404 |

Vercel 等 SPA ホスティングで直URL/リロードでも404にならないよう `vercel.json` に rewrite 設定済み。

## 構成

- `src/App.tsx` — ルーター定義
- `src/components/` — サイト固有レイアウト（SiteNav / SiteFooter / RootLayout / ScrollToTop / Meta / ui）
- `src/routes/` — 各ページ
- `src/shared/` — 機能の共有資産（原本 `demo-sites/shared-ui`。**このサイトからは変更しない**）
- `src/data/site.ts` — 全コンテンツ（商品・工程・About・Visit・FAQ）
- `public/assets/photos/` — 実写真（ASSETS.md に出典とライセンス）

## ドキュメント

| ファイル | 内容 |
|---|---|
| **REDESIGN_AUDIT.md** | 再構築の記録（AIっぽさの原因／壊したパターン／写真の使い方／差し替え注意） |
| **ASSETS.md** | 写真の出典・Unsplash PHOTO_ID・ライセンス・不足写真 |
| FABLE_HANDOFF.md | 引き継ぎ（最初に読む） |
| DESIGN_SYSTEM.md | トークン・書体・温度差・写真ルール |
| COMPONENT_GUIDE.md | ルーティングとページの対応 |
| QA_CHECKLIST.md | 検証済み項目 |
| REPLICATION_PROMPT.md | 再現の判断基準 |

※ 本サイトは架空店舗のデモです。写真は Unsplash のデモ用。実店舗公開時は自店舗撮影に差し替えること。
