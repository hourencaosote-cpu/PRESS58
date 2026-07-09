/**
 * PRESS 58 — サイト全文コンテンツ(架空のデモ店)
 * マルチページ・実写真版。文言の修正はこのファイルで完結する。
 */

export const SHOP = {
  name: 'PRESS 58',
  tagline: 'PRESS IT. CRISP IT. EAT IT.',
  phone: '098-800-5858',
  phoneHref: 'tel:0988005858',
  address: '〒900-0014 沖縄県那覇市松尾2丁目',
  mapQuery: '沖縄県那覇市松尾2丁目',
  instagram: '@press58.okinawa',
  hours: '11:00–21:00（L.O. 20:30）',
  closed: '火曜',
  seats: 'カウンター6席 ＋ テーブル12席',
  takeout: '可（焼きたてが命。5分以内に食べられる距離なら店内推奨）',
  parking: '専用なし。徒歩1分にコインパーキング2か所',
  busy: '平日 12:00–13:00 と 金土の 18:30–20:00 は満席になりやすい',
}

/** グローバルナビ（ルート）。href ではなく to を持つ。 */
export const NAV = [
  { label: 'MENU', to: '/menu' },
  { label: 'THE PRESS', to: '/the-press' },
  { label: 'ABOUT', to: '/about' },
  { label: 'VISIT', to: '/visit' },
]

export const MARQUEE_WORDS = ['SMASHED DAILY', 'NAHA · OKINAWA', 'NO.58', 'CRISPY EDGES', 'EST. 2021']

/* ─────────────────────────────────────────────
   BURGERS — 看板の4つ。説明は具体的に（抽象語を使わない）
   ───────────────────────────────────────────── */

export type Burger = {
  slug: string
  no: string
  en: string
  jp: string
  tagline: string
  price: string
  photo: string
  /** 詳細ページで雰囲気を変えるための2枚目 */
  photoAlt?: string
  heat: 0 | 1 | 2 | 3
  build: { patty: string; cheese: string; sauce: string; extra: string; bun: string }
  /** 味の設計を、順番で具体的に説明する */
  taste: string
  /** おすすめの組み合わせ */
  pairing: string
}

export const BURGERS: Burger[] = [
  {
    slug: 'the-58',
    no: '01',
    en: 'THE 58',
    jp: 'ザ・58',
    tagline: '迷ったら、これ。',
    price: '¥1,180',
    photo: '/assets/photos/burger-58.jpg',
    photoAlt: '/assets/photos/burger-white.jpg',
    heat: 0,
    build: {
      patty: '90gのビーフを鉄板で薄く潰した1枚',
      cheese: 'アメリカンチーズ1枚',
      sauce: '自家製58ソース',
      extra: 'スライスオニオン・ピクルス',
      bun: 'バターで焼いたポテトバンズ',
    },
    taste:
      '薄く潰して縁までカリッと焼いたパティに、まだ溶けきる手前のチーズを重ねる。玉ねぎの甘みとピクルスの酸味、58ソースの軽い酸で最後を締める。飾りは足さない。この1枚でスマッシュの全部がわかる。',
    pairing: 'フライドポテトと、コーラ。定番のシングルセットで。',
  },
  {
    slug: 'double-press',
    no: '02',
    en: 'DOUBLE PRESS',
    jp: 'ダブル・プレス',
    tagline: '肉の比率を、上げる。',
    price: '¥1,580',
    photo: '/assets/photos/burger-double.jpg',
    photoAlt: '/assets/photos/burger-macro.jpg',
    heat: 0,
    build: {
      patty: '90gのスマッシュパティ2枚',
      cheese: 'アメリカンチーズ2枚',
      sauce: '自家製58ソース',
      extra: 'キャラメリゼした玉ねぎ・ピクルス',
      bun: 'バターで焼いたポテトバンズ',
    },
    taste:
      'パティとチーズを二段。間に飴色まで炒めた玉ねぎを挟むから、噛むほど甘さと肉の香ばしさが交互に来る。持つと崩れかけるくらいがちょうどいい。両手でいってほしい。',
    pairing: 'ダブルセットで。重さに負けない冷たいドリンクを添えて。',
  },
  {
    slug: 'smoke-stack',
    no: '03',
    en: 'SMOKE STACK',
    jp: 'スモーク・スタック',
    tagline: '燻し、重ねる。',
    price: '¥1,680',
    photo: '/assets/photos/burger-smoke.jpg',
    photoAlt: '/assets/photos/burger-night.jpg',
    heat: 1,
    build: {
      patty: 'スマッシュパティ2枚',
      cheese: 'スモークチェダー',
      sauce: '黒糖入りスモークBBQソース',
      extra: '自家スモークのパストラミ・ローストオニオン',
      bun: 'ごまバンズ',
    },
    taste:
      '低温で燻したパストラミの脂と、黒糖を溶かしたBBQソースの甘み。スモークチェダーの塩気が全体をつなぐ。甘くて、しょっぱくて、少しだけ煙い。ビールが欲しくなる方向。',
    pairing: 'ジンジャーエール、または店のクラフトコーラで甘さと拮抗させて。',
  },
  {
    slug: 'hot-mess',
    no: '04',
    en: 'HOT MESS',
    jp: 'ホット・メス',
    tagline: '沖縄の、辛いやつ。',
    price: '¥1,480',
    photo: '/assets/photos/burger-hotmess.jpg',
    photoAlt: '/assets/photos/burger-macro.jpg',
    heat: 3,
    build: {
      patty: 'スマッシュパティ1枚 ＋ 目玉焼き',
      cheese: 'アメリカンチーズ',
      sauce: '島唐辛子ソース ＋ 58ソース',
      extra: 'ハラペーニョ・フライドオニオン',
      bun: 'ポテトバンズ',
    },
    taste:
      '島唐辛子のソースは、噛んだ直後より少し遅れて来る。半熟の黄身がその辛さをいったん受け止めて、また辛さが戻る。名前のとおり、手も口元も無事では済まない。おしぼり必須。',
    pairing: '辛さを流す冷たいドリンクを強く推奨。氷多めで。',
  },
]

export function getBurger(slug: string): Burger | undefined {
  return BURGERS.find((b) => b.slug === slug)
}

/* ─────────────────────────────────────────────
   SIDES / DRINKS / ADD-ONS
   ───────────────────────────────────────────── */

export const SIDES = [
  { name: 'フライドポテト', en: 'FRIES', price: '¥380', body: '皮付き。細めで、塩は強め。' },
  { name: 'トリュフ＆パルメザン', en: 'TRUFFLE FRIES', price: '¥580', body: 'ポテトに削りチーズとトリュフオイル。人気。' },
  { name: 'オニオンリング', en: 'ONION RINGS', price: '¥480', body: '厚切り玉ねぎを粗い衣で。4本。' },
]

export const DRINKS = [
  { name: 'クラフトコーラ', price: '¥450', body: 'スパイスを効かせた自家製。甘さ控えめ。' },
  { name: 'コーラ / ジンジャーエール', price: '¥350', body: '氷多めのグラスで。' },
  { name: 'シークヮーサーソーダ', price: '¥450', body: '沖縄産シークヮーサー。辛いバーガーに。' },
  { name: 'ルートビア', price: '¥400', body: '沖縄の定番。好き嫌いは分かれる。' },
]

export const ADDONS = [
  { name: 'パティ追加', price: '+¥300' },
  { name: 'チーズ追加', price: '+¥120' },
  { name: 'ベーコン', price: '+¥250' },
  { name: '目玉焼き', price: '+¥150' },
  { name: 'ハラペーニョ', price: '+¥100' },
]

export const MENU_NOTE =
  'グリーン・スマッシュ（大豆パティ・ヴィーガンソース ¥1,380）もご用意。チーズ抜き・グルテン対応はスタッフへ。'

export const ALLERGEN_NOTE =
  'アレルギー（小麦・乳・卵・大豆など）は注文時にお知らせください。できる範囲で対応します。'

/* ─────────────────────────────────────────────
   THE PRESS — スマッシュの作り方（写真主役・工程）
   ───────────────────────────────────────────── */

export const PRESS_STEPS = [
  {
    no: '01',
    word: 'BALL',
    jp: '肉玉',
    photo: '/assets/photos/beef-raw.jpg',
    body: '粗挽きのビーフを、握らずにゆるく丸める。強く握ると、焼いても縁が広がらない。触りすぎないのが最初のコツ。',
  },
  {
    no: '02',
    word: 'PRESS',
    jp: '潰す',
    photo: '/assets/photos/burger-side.jpg',
    body: '250℃の鉄板に肉玉をのせ、重い鉄板で一気に押しつける。30秒。ここで薄く広げるほど、縁のカリカリが増える。',
  },
  {
    no: '03',
    word: 'SEAR',
    jp: '焼く',
    photo: '/assets/photos/burger-macro.jpg',
    body: '触らずに待つ。接地面が焦げて、レースみたいな縁ができる。この焦げが、スマッシュバーガーの香りの正体。',
  },
  {
    no: '04',
    word: 'STACK',
    jp: '重ねる',
    photo: '/assets/photos/burger-double.jpg',
    body: 'チーズをのせ、余熱でとろかす。バンズは別の鉄板でバター焼き。順番を守ると、持ったときに崩れにくい。',
  },
  {
    no: '05',
    word: 'EAT',
    jp: 'かぶりつく',
    photo: '/assets/photos/hero.jpg',
    body: '完成から3分が食べ頃。冷めると縁の食感が落ちる。だから作り置きはしない。崩れるのを恐れず、大きく口を開けて。',
  },
]

/* ─────────────────────────────────────────────
   ABOUT — 店の人格（偽の長い物語にしない）
   ───────────────────────────────────────────── */

export const ABOUT = {
  lead: '58号線の、あの角から。',
  intro:
    '国道58号線沿いの小さなガレージで、2021年に始めました。ハンバーガーは特別な日のごちそうじゃなく、仕事帰りに寄れるものであってほしい。だから値段は抑えて、味は削らない。潰して、焼いて、渡すだけ。難しいことはしていません。',
  points: [
    {
      head: 'なぜ、4種類だけ？',
      body: 'メニューを増やすと、一枚あたりの手が減ります。私たちは焼きたてを崩さず出すことに全部を使いたい。だから看板は4つ。全部が主役です。',
    },
    {
      head: 'なぜ、スマッシュ？',
      body: '厚いパティは肉汁を閉じ込めますが、薄く潰したパティは「縁の焦げ」を作れる。私たちが好きなのは、そのカリカリと香ばしさ。だから毎回、鉄板に押しつけます。',
    },
    {
      head: 'なぜ、ソースは自家製？',
      body: '既製のソースは味が決まりすぎていて、パティの主張を消してしまう。58ソースも島唐辛子ソースも、店で毎朝仕込みます。辛さや酸味を、パティに合わせて微調整するためです。',
    },
    {
      head: 'どんな店にしたいか',
      body: 'かしこまらない店。ひとりでカウンターに座って、10分で食べて帰ってもいい。手が汚れて、少し笑って、また来たくなる。それだけを狙っています。',
    },
  ],
}

/* ─────────────────────────────────────────────
   FAQ
   ───────────────────────────────────────────── */

export const FAQ_ITEMS = [
  {
    q: 'テイクアウトはできますか？',
    a: 'できます。ただしスマッシュバーガーは焼きたてが命。5分以内に食べられる距離なら、断然その場をおすすめします。',
  },
  {
    q: '予約は必要ですか？',
    a: '不要です。混雑時は店頭で番号札をお渡しします。平日12時台と金土の夜は満席になりやすいので、時間をずらすと待ちません。',
  },
  {
    q: 'ヴィーガン対応はありますか？',
    a: '「グリーン・スマッシュ」が大豆パティ＋ヴィーガンソースです。チーズ抜きも承ります。',
  },
  {
    q: '駐車場はありますか？',
    a: '専用はありませんが、徒歩1分に有料コインパーキングが2か所あります。',
  },
  {
    q: '辛さは調整できますか？',
    a: 'HOT MESS の島唐辛子ソースは別添えにもできます。辛いのが苦手な方は注文時にお伝えください。',
  },
]
