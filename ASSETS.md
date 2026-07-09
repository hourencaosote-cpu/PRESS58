# ASSETS — press58-burger-demo（実写真版）

**写真はすべて実写。Unsplash から取得し、`public/assets/photos/` にローカル保存している。**
旧版のオリジナル SVG バーガー（burger-*.svg / press-plate.svg）は写真に置き換えたため削除済み。

## ライセンス

- 出典: **Unsplash**（https://unsplash.com）
- ライセンス: **Unsplash License** — 商用・非商用ともに無料。許諾・帰属表示は不要（クレジットは推奨）。
  競合店の写真・著作権不明の写真・ロゴが主役の写真は使用していない。
- 取得元 URL の形: `https://images.unsplash.com/photo-<PHOTO_ID>?w=1400&q=75&auto=format&fit=crop`
- 取得日: 2026-07-08

## 使用写真一覧（ファイル / 用途 / Unsplash PHOTO_ID）

| ファイル | 用途 | Unsplash PHOTO_ID |
|---|---|---|
| photos/hero.jpg | Home ヒーロー / THE PRESS step05 | 1544148103-0773bf10d330 |
| photos/burger-58.jpg | THE 58（商品01・Menu・Detail） | 1568901346375-23c9450c58cd |
| photos/burger-double.jpg | DOUBLE PRESS（商品02）/ THE PRESS step04 | 1572802419224-296b0aeee0d9 |
| photos/burger-smoke.jpg | SMOKE STACK（商品03） | 1553979459-d2229ba7433b |
| photos/burger-hotmess.jpg | HOT MESS（商品04） | 1550317138-10000687a72b |
| photos/burger-macro.jpg | 断面マクロ（Home/Detail/THE PRESS step03） | 1596956470007-2bf6095e7e16 |
| photos/burger-white.jpg | THE 58 の2枚目（白背景で質感変化） | 1552526881-721ce8509abb |
| photos/burger-side.jpg | THE PRESS step02（潰す） | 1561758033-d89a9ad46330 |
| photos/burger-night.jpg | SMOKE STACK の2枚目 | 1586190848861-99aa4a171e90 |
| photos/burger-sesame.jpg | 予備（差し替え候補） | 1571091718767-18b5b1457add |
| photos/fries.jpg | SIDES（トリュフ＆パルメザン） | 1573080496219-bb080dd4f877 |
| photos/drink.jpg | ドリンク（無ブランドのコーラ） | 1595854341625-f33ee10dbf94 |
| photos/beef-raw.jpg | About 素材 / THE PRESS step01（肉玉） | 1603048297172-c92544798d5a |
| photos/interior.jpg | 店内（Home/Visit）— オープンキッチン | 1552566626-52f8b828add9 |
| photos/table.jpg | 店内テーブル（Visit） | 1533777419517-3e4017e2e15a |

## 使わなかった候補と理由（記録）

- 50年代アメリカンダイナー（ネオン・チェッカー・星条旗・壁のホイール）→ ブリーフ禁止事項に該当、不使用。
- Coca-Cola の缶／瓶／ロゴ入りナプキン（Gourmet Burger Kitchen 等）→ ロゴが主役の写真は不使用。
- ステーキ／リブ／ピザ／ブランチ等の非バーガー写真 → 業種に合わず不使用。

## 不足している写真（実店舗で差し替え推奨）

制作環境で「ブランドに合う、非ダイナーの外観・入口」の実写が見つからなかった。
- **店の外観・入口（夜）** — 現状は VISIT を店内写真2枚＋地図で構成。実店舗の外観写真に差し替えると、より“行ける感”が増す。
- 鉄板でパティを潰す**調理アクションの実写** — 現状 THE PRESS は肉玉→断面→重ね→完成の実写で工程を語っている。実店舗の鉄板作業写真があれば step02/03 に差し替えると強い。

## 差し替えの指針

- 実店舗撮影に差し替える場合は、同じファイル名で `public/assets/photos/` に置くだけで反映される（data/site.ts のパスは固定）。
- トーンを揃える: 暗めの背景・寄りのマクロ・照りと湯気。明るい白背景（burger-white）は1〜2枚に留める。
- 縦横比: 商品は 4:3、ヒーロー/工程は横長を object-cover で使用。
