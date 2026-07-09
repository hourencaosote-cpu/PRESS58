import { Link, useParams } from 'react-router-dom'
import Meta from '../components/Meta'
import Reveal from '../shared/Reveal'
import { Container, Heat } from '../components/ui'
import { BURGERS, getBurger } from '../data/site'
import NotFound from './NotFound'

/* Menu Detail：商品を主役に。plateごとにテンプレ感を減らすため、
   偶数/奇数で写真の置き方・背景・見出し位置を変える。 */

export default function MenuDetail() {
  const { slug } = useParams()
  const burger = slug ? getBurger(slug) : undefined
  if (!burger) return <NotFound />

  const index = BURGERS.findIndex((b) => b.slug === burger.slug)
  const next = BURGERS[(index + 1) % BURGERS.length]
  const dark = index % 2 === 1 // 商品ごとに温度を変える

  const buildRows: [string, string][] = [
    ['PATTY', burger.build.patty],
    ['CHEESE', burger.build.cheese],
    ['SAUCE', burger.build.sauce],
    ['EXTRA', burger.build.extra],
    ['BUN', burger.build.bun],
  ]

  return (
    <>
      <Meta
        title={`${burger.en}｜MENU`}
        description={`${burger.jp}（${burger.en}）${burger.price}。${burger.taste}`}
      />

      {/* HERO：写真を大きく。背景は商品ごとに黒/クリーム */}
      <section className={dark ? 'bg-black' : 'bg-bg'}>
        <div className="pt-16 sm:pt-20">
          <Container>
            <Link
              to="/menu"
              className={`slam text-sm ${dark ? 'text-bg/70' : 'text-mute'} hover:text-accent`}
            >
              ← MENU
            </Link>
          </Container>

          <Container className="pt-6">
            <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={burger.photo}
                  alt={`${burger.jp}（${burger.en}）`}
                  width={1400}
                  height={1050}
                  className="aspect-[4/3] w-full border-4 border-ink object-cover"
                  fetchPriority="high"
                />
              </div>
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="slam text-5xl text-accent">{burger.no}</span>
                <h1 className={`slam mt-2 text-6xl leading-none sm:text-7xl ${dark ? 'text-bg' : 'text-ink'}`}>
                  {burger.en}
                </h1>
                <p className={`mt-3 text-xl font-bold ${dark ? 'text-bg/70' : 'text-mute'}`}>
                  {burger.jp}・{burger.tagline}
                </p>
                <div className="mt-6 flex items-center gap-6">
                  <span className={`slam text-4xl ${dark ? 'text-bg' : 'text-ink'}`}>{burger.price}</span>
                  {burger.heat > 0 && (
                    <span className={`flex items-center gap-2 text-sm font-bold ${dark ? 'text-bg/70' : 'text-mute'}`}>
                      辛さ <Heat level={burger.heat} />
                    </span>
                  )}
                </div>
                <Link
                  to="/order"
                  className="mt-8 inline-block bg-accent px-8 py-4 text-base font-black tracking-wider text-accent-ink transition-transform hover:scale-[1.03]"
                >
                  これを注文する
                </Link>
              </div>
            </div>
          </Container>
          <div className="h-16 sm:h-20" />
        </div>
      </section>

      {/* 味の設計（具体的な説明が主役） */}
      <section className="py-16 sm:py-24">
        <Container width="max-w-4xl">
          <Reveal>
            <p className="text-sm font-bold tracking-[0.2em] text-accent">HOW IT TASTES</p>
            <p className="mt-5 text-xl leading-loose text-ink sm:text-2xl sm:leading-[1.9]">{burger.taste}</p>
          </Reveal>
        </Container>
      </section>

      {/* 構成（スペック表）＋ 2枚目の写真で見た目を変える */}
      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="slam text-4xl text-ink sm:text-5xl">BUILD</h2>
              <dl className="mt-6 border-t-2 border-ink">
                {buildRows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-4">
                    <dt className="slam text-lg text-accent">{k}</dt>
                    <dd className="leading-relaxed text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 border-l-4 border-accent bg-bg p-5">
                <p className="text-sm font-bold tracking-wider text-accent">おすすめの組み合わせ</p>
                <p className="mt-2 leading-relaxed text-ink">{burger.pairing}</p>
              </div>
            </div>

            {burger.photoAlt && (
              <div className="lg:col-span-6">
                <img
                  src={burger.photoAlt}
                  alt={`${burger.jp}の断面`}
                  loading="lazy"
                  width={1400}
                  height={1050}
                  className="h-full min-h-[280px] w-full border-4 border-ink object-cover"
                />
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 次の一枚へ */}
      <section className="border-t-4 border-ink">
        <Link to={`/menu/${next.slug}`} className="group block bg-black">
          <Container className="flex flex-col gap-2 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-mustard">NEXT</p>
              <p className="slam mt-1 text-4xl text-bg group-hover:text-accent sm:text-5xl">{next.en}</p>
            </div>
            <span className="slam text-2xl text-bg/60 group-hover:text-bg">{next.jp} →</span>
          </Container>
        </Link>
      </section>
    </>
  )
}
