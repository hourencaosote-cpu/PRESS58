import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Meta from '../components/Meta'
import { Container, Heat } from '../components/ui'
import { ADDONS, BURGERS, DRINKS, SIDES } from '../data/site'

/* Order：デモ注文フロー。商品選択→個数→オプション→サマリー→確定（デモ）。
   ボタンを押して何も起きない状態は作らない。実注文はしない。 */

const yen = (s: string) => Number(s.replace(/[^0-9]/g, '')) || 0
const fmt = (n: number) => `¥${n.toLocaleString('ja-JP')}`

type Line = {
  id: number
  burgerSlug: string
  qty: number
  addons: string[] // addon names
  side?: string
  drink?: string
  price: number // unit price incl. addons/side/drink
}

export default function Order() {
  // 選択中の構成
  const [slug, setSlug] = useState(BURGERS[0].slug)
  const [qty, setQty] = useState(1)
  const [addons, setAddons] = useState<string[]>([])
  const [side, setSide] = useState<string>('')
  const [drink, setDrink] = useState<string>('')

  const [lines, setLines] = useState<Line[]>([])
  const [placed, setPlaced] = useState<{ no: string; total: number } | null>(null)

  const burger = BURGERS.find((b) => b.slug === slug)!

  const unitPrice = useMemo(() => {
    let p = yen(burger.price)
    for (const a of addons) p += yen(ADDONS.find((x) => x.name === a)?.price ?? '')
    if (side) p += yen(SIDES.find((x) => x.en === side)?.price ?? '')
    if (drink) p += yen(DRINKS.find((x) => x.name === drink)?.price ?? '')
    return p
  }, [burger, addons, side, drink])

  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0)

  const toggleAddon = (name: string) =>
    setAddons((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]))

  const addToOrder = () => {
    setLines((prev) => [
      ...prev,
      { id: Date.now(), burgerSlug: slug, qty, addons, side, drink, price: unitPrice },
    ])
    // reset options for next item
    setQty(1)
    setAddons([])
    setSide('')
    setDrink('')
  }

  const removeLine = (id: number) => setLines((prev) => prev.filter((l) => l.id !== id))

  const placeOrder = () => {
    const no = `58-${Math.floor(1000 + Math.random() * 9000)}`
    setPlaced({ no, total })
    setLines([])
  }

  const sideName = (en?: string) => SIDES.find((s) => s.en === en)?.name

  // ── 確定後（デモ）
  if (placed) {
    return (
      <>
        <Meta title="ORDER 確定（デモ）" description="PRESS 58 のデモ注文が完了しました。" />
        <div className="bg-black">
          <Container width="max-w-2xl" className="flex min-h-[80svh] flex-col justify-center py-32 text-center">
            <p className="slam text-2xl text-mustard">ORDER RECEIVED</p>
            <p className="slam mt-4 text-6xl text-bg sm:text-7xl">受付番号 {placed.no}</p>
            <p className="mt-6 text-lg text-bg/80">合計 {fmt(placed.total)}（税込）</p>
            <p className="mt-2 text-bg/60">できあがったら番号でお呼びします。焼きたてを、崩れる前に。</p>
            <div className="mx-auto mt-8 max-w-md border border-mustard/40 px-5 py-3">
              <p className="text-sm tracking-wide text-mustard">Concept demo — no real order is placed.</p>
              <p className="mt-1 text-xs text-bg/50">これはデモです。実際の注文・決済は行われません。</p>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => setPlaced(null)}
                className="bg-accent px-8 py-4 text-base font-black tracking-wider text-accent-ink"
              >
                もう一度みる
              </button>
              <Link to="/menu" className="border-2 border-bg px-8 py-4 text-base font-black tracking-wider text-bg hover:bg-bg hover:text-ink">
                MENU へ
              </Link>
            </div>
          </Container>
        </div>
      </>
    )
  }

  return (
    <>
      <Meta
        title="ORDER"
        description="PRESS 58 のデモ注文。バーガーを選んで、個数とトッピング、サイド・ドリンクを足して、注文サマリーを確認。（デモサイト）"
      />

      <section className="bg-black pt-28 pb-12 sm:pt-32">
        <Container>
          <p className="text-sm font-bold tracking-[0.3em] text-mustard">PICK · STACK · GO</p>
          <h1 className="slam mt-3 text-6xl text-bg sm:text-7xl">ORDER</h1>
          <p className="mt-4 max-w-xl text-bg/70">
            選んで、足して、確認するだけ。これはデモです（実際の注文・決済はされません）。
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* ── 左：ビルダー ── */}
            <div className="lg:col-span-7">
              {/* 1. バーガー選択 */}
              <fieldset>
                <legend className="slam text-2xl text-ink">1. バーガーを選ぶ</legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {BURGERS.map((b) => {
                    const on = b.slug === slug
                    return (
                      <button
                        key={b.slug}
                        type="button"
                        onClick={() => setSlug(b.slug)}
                        aria-pressed={on}
                        className={`flex items-center gap-3 border-2 p-3 text-left transition-colors ${
                          on ? 'border-accent bg-accent/5' : 'border-line hover:border-ink'
                        }`}
                      >
                        <img src={b.photo} alt="" loading="lazy" width={120} height={120} className="h-16 w-16 shrink-0 border-2 border-ink object-cover" />
                        <span className="min-w-0">
                          <span className="slam block text-lg text-ink">{b.en}</span>
                          <span className="flex items-center gap-2 text-sm text-mute">
                            {b.price}
                            {b.heat > 0 && <Heat level={b.heat} />}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              {/* 2. 個数 */}
              <fieldset className="mt-8">
                <legend className="slam text-2xl text-ink">2. 個数</legend>
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center border-2 border-ink">
                    <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="減らす" className="slam px-4 py-2 text-2xl text-ink hover:bg-ink hover:text-bg">
                      −
                    </button>
                    <span aria-live="polite" className="slam w-12 text-center text-2xl text-ink">
                      {qty}
                    </span>
                    <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="増やす" className="slam px-4 py-2 text-2xl text-ink hover:bg-ink hover:text-bg">
                      ＋
                    </button>
                  </div>
                </div>
              </fieldset>

              {/* 3. オプション */}
              <fieldset className="mt-8">
                <legend className="slam text-2xl text-ink">3. トッピング（任意）</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ADDONS.map((a) => {
                    const on = addons.includes(a.name)
                    return (
                      <button
                        key={a.name}
                        type="button"
                        onClick={() => toggleAddon(a.name)}
                        aria-pressed={on}
                        className={`border-2 px-3 py-2 text-sm font-bold transition-colors ${
                          on ? 'border-accent bg-accent text-accent-ink' : 'border-line text-ink hover:border-ink'
                        }`}
                      >
                        {a.name} <span className={on ? 'text-accent-ink' : 'text-accent'}>{a.price}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-bold text-mute">サイド</span>
                    <select value={side} onChange={(e) => setSide(e.target.value)} className="mt-1 w-full border-2 border-line bg-bg px-3 py-2.5 text-ink outline-none focus:border-accent">
                      <option value="">なし</option>
                      {SIDES.map((s) => (
                        <option key={s.en} value={s.en}>
                          {s.name}（{s.price}）
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-sm font-bold text-mute">ドリンク</span>
                    <select value={drink} onChange={(e) => setDrink(e.target.value)} className="mt-1 w-full border-2 border-line bg-bg px-3 py-2.5 text-ink outline-none focus:border-accent">
                      <option value="">なし</option>
                      {DRINKS.map((d) => (
                        <option key={d.name} value={d.name}>
                          {d.name}（{d.price}）
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </fieldset>

              <button
                type="button"
                onClick={addToOrder}
                className="mt-8 w-full bg-ink px-6 py-4 text-base font-black tracking-wider text-bg transition-transform hover:scale-[1.01] sm:w-auto sm:px-10"
              >
                この内容で追加（{fmt(unitPrice * qty)}）
              </button>
            </div>

            {/* ── 右：注文サマリー（sticky） ── */}
            <div className="lg:col-span-5">
              <div className="border-4 border-ink bg-surface p-6 lg:sticky lg:top-24">
                <h2 className="slam text-3xl text-ink">YOUR ORDER</h2>

                {lines.length === 0 ? (
                  <p className="mt-6 leading-relaxed text-mute">まだ何も選ばれていません。左で選んで「追加」してください。</p>
                ) : (
                  <ul className="mt-6 space-y-4">
                    {lines.map((l) => {
                      const b = BURGERS.find((x) => x.slug === l.burgerSlug)!
                      return (
                        <li key={l.id} className="border-b border-line pb-4">
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="slam text-lg text-ink">
                              {b.en} <span className="text-accent">×{l.qty}</span>
                            </span>
                            <span className="font-bold text-ink">{fmt(l.price * l.qty)}</span>
                          </div>
                          {(l.addons.length > 0 || l.side || l.drink) && (
                            <p className="mt-1 text-sm text-mute">
                              {[...l.addons, sideName(l.side), l.drink].filter(Boolean).join('・')}
                            </p>
                          )}
                          <button type="button" onClick={() => removeLine(l.id)} className="mt-1 text-xs font-bold text-accent hover:underline">
                            削除
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}

                <div className="mt-6 flex items-baseline justify-between border-t-2 border-ink pt-4">
                  <span className="slam text-2xl text-ink">合計</span>
                  <span className="slam text-3xl text-accent">{fmt(total)}</span>
                </div>

                <button
                  type="button"
                  onClick={placeOrder}
                  disabled={lines.length === 0}
                  className="mt-6 w-full bg-accent px-6 py-4 text-base font-black tracking-wider text-accent-ink transition-transform enabled:hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  注文を確定（デモ）
                </button>
                <p className="mt-3 text-center text-xs text-mute">Concept demo — no real order is placed.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
