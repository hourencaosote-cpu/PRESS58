# COMPONENT GUIDE — press58-burger-demo（マルチページ版）

## ルーティング

- `src/App.tsx`：`createBrowserRouter` でルート定義。全ルートは `RootLayout` の子。
- `src/components/RootLayout.tsx`：`<ScrollToTop /> + <SiteNav /> + <Outlet /> + <SiteFooter />`
- `vercel.json`：`/(.*) → /index.html`（直URL/リロードで404にしない）

## src/components/（サイト固有。shared-ui は変更しない）

| ファイル | 役割 |
|---|---|
| SiteNav | react-router `NavLink` のグローバルナビ。ソリッドなクリーム地ヘッダ。モバイルは黒地ドロワー（条件レンダリング＋クリックで明示クローズ） |
| SiteFooter | 黒地フッター（`Link`） |
| RootLayout | 全ページの骨組み（Outlet） |
| ScrollToTop | ルート変更で先頭へ |
| Meta | ページ単位で title/description/og |
| ui.tsx | `Container`(幅props) / `SectionHead`(size で温度差) / `Heat`(辛さメーター) |

> なぜ SiteNav を自作したか：shared-ui の SiteHeader は `<a href>` 前提でルーター遷移・アクティブ表示に
> 対応しない。shared-ui を変更すると他4サイトへ影響するため、サイト側でルーター対応版を持った。

## src/shared/（機能の共有資産。原本 demo-sites/shared-ui。ここからは変更しない）

| コンポーネント | 使用ページ |
|---|---|
| Reveal | 全ページ（reduced-motion で静的） |
| Faq | Visit |
| MapEmbed | Visit |
| （SiteHeader/ContactForm/Modal/BeforeAfter 等） | 本サイトでは未使用だが同梱維持 |

## src/routes/（各ページ・固有の温度）

Home / Menu / MenuDetail / ThePress / About / Visit / Order / NotFound。
温度差の設計は DESIGN_SYSTEM.md の表を参照。

## データと写真

- コンテンツは `src/data/site.ts` のみで完結。
  - 商品：`BURGERS[]`（slug / build / taste / pairing / photo / photoAlt / heat）
  - 工程：`PRESS_STEPS[]`（photo 付き）／ About：`ABOUT` ／ サイド等：`SIDES/DRINKS/ADDONS`
- 写真は `public/assets/photos/`。差し替えは同名で上書き（パス固定）。出典は ASSETS.md。

## Order フロー（src/routes/Order.tsx）

商品選択 → 個数 → トッピング/サイド/ドリンク → 「追加」で明細に積む → 合計 → 「注文を確定（デモ）」で
受付番号を発行し `Concept demo — no real order is placed.` を表示。実注文・決済はしない。
価格は data の文字列（例 `¥1,180`）を数値化して合算。
