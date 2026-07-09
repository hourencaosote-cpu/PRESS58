# DESIGN SYSTEM — PRESS 58（実写真・マルチページ版）

## コンセプト

**「本物の写真を主役に、SLAM は要所で効かせる」**

旧版は自作SVG＋巨大タイポで全ページを押し切っていた。今回の核は
**写真を主役にし、ページごとに温度差を作る**こと（詳細は REDESIGN_AUDIT.md）。

## カラートークン（src/index.css @theme）

| トークン | 値 | 用途 |
|---|---|---|
| bg | #F3EBD8 | クリーム |
| surface | #EAE0C8 | 一段沈めた面 |
| ink | #171310 | 黒に近い焦げ茶 |
| mute | #5C5245 | 補足 |
| line | #D6CBB2 | 罫線 |
| accent | #E0311A | ホットレッド。CTA・強調 |
| accent-hover | #C22610 | hover |
| accent-ink | #F3EBD8 | accent 上の文字 |
| mustard | #E2A32B | 差し色 |
| black | #171310 | 黒背景セクション・フッター |

## タイポグラフィ

- ディスプレイ: **Anton**（.slam / uppercase / line-height 0.92）
- 本文・和文: **Noto Sans JP** 400/700/900
- SectionHead は `size` で大きさを変える（xl=Home級 / lg / md）。**全ページで最大にしない**。

## 写真ルール（今回の核）

- 主役は写真。文字を重ねるときは `.photo-scrim`（下からの可読性グラデ）を必ず敷く。
- ブランド寄せは `.photo-warm`（彩度+5%/コントラスト+3%）まで。加工で作り物にしない。
- Home Hero のみ `.ken-burns`（18sのゆっくりズーム）。reduced-motion で停止。
- 縦横比: 商品 4:3、ヒーロー/工程は横長を object-cover。角丸なし・太い黒枠（border-4 border-ink）で“POP”を作る。
- 実写選定: 暗め背景・寄りのマクロ・照りと湯気。白背景は1〜2枚に限定。

## シグネチャー（残す）

1. **Brand Marquee**（.marquee・赤帯・無限スクロール・reduced-motionで停止）。Home に一度だけ。
2. **SLAM**（Anton 巨大圧縮大文字）。要所で。
3. スマッシュ感（潰す・縁のカリカリ・自家製ソース）を写真と工程で。

## 温度差（ページごとに変える）

| ページ | 温度 | 手法 |
|---|---|---|
| Home | 最強 | 写真フルブリードHero＋Marquee＋大SLAM |
| Menu | 高（graphic） | 左右交互ポスター、活版風リスト |
| MenuDetail | 中（商品主役） | 大きな商品写真、味の設計が主役。偶数/奇数で黒/クリーム反転 |
| ThePress | 高（熱） | 工程フルブリード、動き強め |
| About | 静 | 小さめ見出し、余白、生肉の一枚 |
| Visit | 実用 | 表・地図・FAQ、装飾控えめ |
| Order | シンプル | フォーム的、分かりやすさ優先 |

## Motion（動かすのは3箇所だけ）

- Home Hero（ken-burns）/ Marquee / ThePress（工程の左右スライド）。他は Reveal のフェードのみ。
- reduced-motion で ken-burns・Marquee 停止、Reveal は静的（shared/Reveal）。

## 禁止（ブリーフ）

全ページ巨大タイポ / 全ページMarquee / 全要素が動く / ネオン / 炎 / アメリカ国旗 / 50年代ダイナー /
チェッカー乱用 / ステッカー過多 / 「ジューシー・濃厚・最高」等の抽象コピペ / 架空のレビュー・創業史 /
AIイラストを主役 / SVGで写真の代わりをごまかす / ロゴが主役の写真。
