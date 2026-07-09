# FABLE_HANDOFF — press58-burger-demo（実写真・マルチページ版）

最終更新: 2026-07-08（Fable 5）

## 1. サイトの目的
沖縄・那覇のスマッシュバーガー店（架空 PRESS 58）の営業用デモ。
2026-07-08 に**単一ページ（自作SVG）→ 実写真主役の複数ページ**へ再構築。

## 2. 何が変わったか
- ルーティング導入（react-router-dom v7）＋ vercel.json
- 8ページ：Home / Menu / MenuDetail×4 / ThePress / About / Visit / Order（+404）
- **バーガーを自作SVG → Unsplashの実写15枚**に置換（ASSETS.md）。旧SVGは削除
- ページごとに温度差を設計（Home/ThePress は強く、About/Visit は静か）
- 動くデモ注文フローを新設
- 旧単一ページは `.backup-singlepage/` に退避

## 3. 再利用した資産
- `src/shared/`（原本 demo-sites/shared-ui）：Reveal / Faq / MapEmbed を使用
- **shared-ui は今回いっさい変更していない**（他4サイトへ影響なし）

## 4. 新規制作部分
- `src/App.tsx`（ルーター）、`src/components/`（SiteNav/SiteFooter/RootLayout/ScrollToTop/Meta/ui）
- `src/routes/` 8ページ、`src/data/site.ts`（商品の具体的説明・工程・About・Visit）
- 写真の取得・選定・配置（public/assets/photos/）、index.css の写真ユーティリティ

## 5. デザイン判断
DESIGN_SYSTEM.md / REDESIGN_AUDIT.md 参照。核：写真主役＋温度差。SLAM/Marquee は要所に絞る。

## 6. 絶対に崩してはいけない部分
- **写真が主役**（SVG/AI画像で代替しない）。文字は scrim を敷いてから重ねる
- Marquee は Home に一度だけ。動くのは Home Hero / Marquee / ThePress のみ
- ページの温度差（全ページ同じ強さにしない）
- 禁止事項：ネオン/炎/星条旗/50年代ダイナー/チェッカー乱用/ロゴ主役写真/抽象コピペ
- shared-ui を変更しない。トークン名維持
- モバイルドロワーは条件レンダリング（AnimatePresence exit 残留を避ける）

## 7. 未完了 / 既知の不足
- 店の**外観**と**鉄板の調理アクション**の実写が未取得（ASSETS.md「不足している写真」）。実店舗写真で差し替え推奨
- 注文フローはデモ（実決済なし・意図的）

## 8. 次モデルが最初に読むファイル
1. この FABLE_HANDOFF.md
2. REDESIGN_AUDIT.md（再構築の思想）＋ ASSETS.md（写真の扱い）
3. COMPONENT_GUIDE.md → DESIGN_SYSTEM.md

## 9. Sonnet / Opus への具体的指示
- 文言・商品の変更は `src/data/site.ts` のみ。商品は `BURGERS[]`（photo/taste/build/pairing）
- 写真差し替えは `public/assets/photos/` に**同名で上書き**（data のパスは固定）。Unsplash写真は実店舗撮影に差し替える
- 新ページを足すなら `src/routes/` ＋ `App.tsx`。マストヘッドは既存と違う構造にし、温度差を保つ
- ヘッダー/フッターは `src/components/SiteNav`・`SiteFooter`（shared-ui ではない）
- ビルド: `set PATH=C:\Program Files\nodejs;%PATH%` → `npm run build`
- 検証: QA_CHECKLIST.md 準拠。preview_resize で明示ビューポートにしてから overflow を測る

## スコープ
- 今回のタスクは press58-burger-demo 単体。他4サイト（northform/koan/nami/northline）と shared-ui は**未変更**。
