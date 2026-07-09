# QA CHECKLIST — press58-burger-demo（実写真・マルチページ版 / 2026-07-08）

## ビルド
- [x] `npm run build`（tsc -b + vite build）成功。型エラーなし
- [x] shared-ui は今回未変更（他4サイトへ影響なし）
- [x] 旧SVGバーガー（burger-*.svg / press-plate.svg）は写真置換で削除。参照残りなし

## ルーティング（全route直アクセス / Vercel reload 想定）
- [x] `/` `/menu` `/menu/:slug`×4 `/the-press` `/about` `/visit` `/order` すべて描画
- [x] 各ページで document.title / description / og が切替（Meta）
- [x] 各ページに h1 が1つ
- [x] 不正 slug `/menu/nope` → 404（NotFound）
- [x] `vercel.json` rewrite で直URL/リロードに対応

## 写真（実写が主役）
- [x] 使用写真15枚すべて HTTP 200
- [x] Home ヒーローが写真フルブリード＋scrim＋Anton見出し（実測: 幅=ビューポート、h1=Anton/クリーム）
- [x] 出典・ライセンス（Unsplash License）・PHOTO_ID を ASSETS.md に記録

## Order フロー（動くデモ）
- [x] 商品選択→個数±→トッピング/サイド/ドリンク→「追加」で明細に反映
- [x] 合計が加算表示される
- [x] 「注文を確定（デモ）」で受付番号＋`Concept demo — no real order is placed.` 表示
- [x] 明細0件のとき確定ボタンは disabled（押しても何も起きない状態を回避）

## 機能 / a11y
- [x] Console error なし（現行ビルド。error boundary 非表示、SiteNav 正常）
      ※ 編集途中HMRの AnimatePresence エラーはログ残留のみ。条件レンダリングに変更して解消
- [x] モバイル: ドロワー開閉（4ナビ＋注文＋電話）、リンクで遷移して自動クローズ
- [x] reduced-motion: ken-burns / Marquee 停止、Reveal 静的（環境で reduced=true を確認）
- [x] :focus-visible（赤アウトライン）、辛さメーターに aria-label、トグルに aria-pressed、数量に aria-live

## レスポンシブ（横スクロール = 0）
- [x] Desktop 1440：全route overflow 0
- [x] Laptop 1024：全route overflow 0
- [x] Mobile 390：全route overflow 0

## AIっぽさ / 温度差の自己評価（10点）
- 第一印象 9 ／ 本物写真が主役 9.5 ／ ページごとの温度差 9 ／ 文章の具体性 9（味を順番で説明）／
  “無料素材の寄せ集め感” 解消 8.5（暗めトーンで統一）／ 店の雰囲気 8.5 ／ 営業説得力 9 ／
  多ページ化＝単なる分割ではない 9（役割と温度を分けた）

## 既知の制限 / 未取得
- 店の**外観・入口**の実写が未取得 → Visit は店内2枚＋地図で構成（ASSETS.md に明記）
- 鉄板の**調理アクション**実写が未取得 → THE PRESS は肉玉/断面/重ね/完成の実写で工程を表現
- 注文フローはデモ（実決済なし）
- 検証環境の screenshot が断続的にタイムアウトするため、視覚確認は写真の個別 Read ＋ DOM/計測 eval で代替
  （全写真は取得時に目視、Hero構造・寸法・色・フォントを実測で確認）
