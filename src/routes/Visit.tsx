import { Link } from 'react-router-dom'
import Meta from '../components/Meta'
import MapEmbed from '../shared/MapEmbed'
import Faq from '../shared/Faq'
import { Container } from '../components/ui'
import { FAQ_ITEMS, SHOP } from '../data/site'

/* Visit：派手にしない。実際に行ける感じを優先。静かで実用的。 */

export default function Visit() {
  const rows: [string, string][] = [
    ['住所', SHOP.address],
    ['営業時間', `${SHOP.hours}`],
    ['定休日', `${SHOP.closed}曜`],
    ['電話', SHOP.phone],
    ['席数', SHOP.seats],
    ['テイクアウト', SHOP.takeout],
    ['駐車場', SHOP.parking],
    ['混みやすい時間', SHOP.busy],
  ]

  return (
    <>
      <Meta
        title="VISIT"
        description={`PRESS 58 へのアクセス。${SHOP.address}／${SHOP.hours}（${SHOP.closed}休）。テイクアウト可、席数・駐車場・混雑時間の案内。（デモサイト）`}
      />

      {/* Masthead：落ち着いたクリーム地。小さめの見出し */}
      <section className="pt-28 pb-10 sm:pt-32">
        <Container>
          <p className="text-sm font-bold tracking-[0.2em] text-accent">FIND US</p>
          <h1 className="slam mt-3 text-5xl text-ink sm:text-6xl">VISIT</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-mute">
            国道58号線からすぐ、松尾の角。予約は不要です。焼きたてを出すので、
            混雑時は少し待つこともあります。
          </p>
        </Container>
      </section>

      {/* 店の写真（実用的に2枚） */}
      <section>
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            <img
              src="/assets/photos/interior.jpg"
              alt="PRESS 58 の店内。オープンキッチンと鉄板、カウンター席。"
              loading="lazy"
              width={1400}
              height={933}
              className="aspect-[3/2] w-full border-2 border-ink object-cover sm:col-span-2"
            />
            <img
              src="/assets/photos/table.jpg"
              alt="店内のテーブル席。"
              loading="lazy"
              width={1400}
              height={933}
              className="aspect-[3/2] w-full border-2 border-ink object-cover"
            />
          </div>
        </Container>
      </section>

      {/* 情報テーブル ＋ 地図 */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="slam text-3xl text-ink sm:text-4xl">SHOP INFO</h2>
              <dl className="mt-6 border-t border-ink">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-sm font-bold text-mute">{k}</dt>
                    <dd className="leading-relaxed text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={SHOP.phoneHref}
                className="mt-6 inline-block slam text-3xl text-accent hover:text-accent-hover"
              >
                {SHOP.phone}
              </a>
            </div>

            <div>
              <MapEmbed
                query={SHOP.mapQuery}
                title="PRESS 58 の地図"
                className="h-64 w-full border-2 border-ink sm:h-80"
              />
              <p className="mt-3 text-sm leading-relaxed text-mute">
                ゆいレール「牧志駅」から徒歩8分。国際通りから一本入った静かな通り沿いです。
                看板は小さめ。赤い「58」が目印。
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-line py-14 sm:py-20">
        <Container width="max-w-3xl">
          <h2 className="slam text-3xl text-ink sm:text-4xl">FAQ</h2>
          <div className="mt-8">
            <Faq items={FAQ_ITEMS} />
          </div>
          <div className="mt-12">
            <Link to="/order" className="inline-block bg-accent px-8 py-4 text-base font-black tracking-wider text-accent-ink transition-transform hover:scale-[1.03]">
              先に注文しておく →
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
