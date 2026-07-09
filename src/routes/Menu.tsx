import { Link } from 'react-router-dom'
import Meta from '../components/Meta'
import Reveal from '../shared/Reveal'
import { Container, Heat } from '../components/ui'
import { ADDONS, ALLERGEN_NOTE, BURGERS, DRINKS, MENU_NOTE, SIDES } from '../data/site'

/* Menu：カード4枚並びにしない。商品ごとに大きく、左右交互のポスターとして見せる。 */

export default function Menu() {
  return (
    <>
      <Meta
        title="MENU"
        description="PRESS 58 のメニュー。看板の4バーガー（THE 58 / DOUBLE PRESS / SMOKE STACK / HOT MESS）、サイド、ドリンク、追加トッピング。（デモサイト）"
      />

      {/* Masthead：黒地に大きくMENU */}
      <section className="bg-black pt-28 pb-14 sm:pt-32">
        <Container>
          <p className="text-sm font-bold tracking-[0.3em] text-mustard">EAT HERE</p>
          <h1 className="slam mt-3 text-6xl text-bg sm:text-8xl">MENU</h1>
          <p className="mt-5 max-w-xl leading-relaxed text-bg/70">
            看板は4つ。全部が主役です。写真は実物、価格は税込。迷ったら「THE 58」から。
          </p>
        </Container>
      </section>

      {/* 4バーガー：左右交互の大きなポスター */}
      <section>
        {BURGERS.map((b, i) => {
          const reversed = i % 2 === 1
          return (
            <div key={b.slug} className={i % 2 === 1 ? 'bg-surface' : 'bg-bg'}>
              <Container className="py-14 sm:py-20">
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                  <Reveal className={reversed ? 'lg:order-2' : ''}>
                    <Link to={`/menu/${b.slug}`} className="group block overflow-hidden border-4 border-ink">
                      <img
                        src={b.photo}
                        alt={`${b.jp}（${b.en}）`}
                        loading="lazy"
                        width={1400}
                        height={1050}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </Link>
                  </Reveal>

                  <div className={reversed ? 'lg:order-1' : ''}>
                    <div className="flex items-baseline gap-3">
                      <span className="slam text-4xl text-accent">{b.no}</span>
                      <h2 className="slam text-5xl text-ink sm:text-6xl">{b.en}</h2>
                    </div>
                    <p className="mt-2 text-lg font-bold text-mute">{b.jp}・{b.tagline}</p>

                    <p className="mt-5 max-w-md leading-loose text-ink">{b.taste}</p>

                    <div className="mt-6 flex items-center gap-6">
                      <span className="slam text-3xl text-ink">{b.price}</span>
                      {b.heat > 0 && (
                        <span className="flex items-center gap-2 text-sm font-bold text-mute">
                          辛さ <Heat level={b.heat} />
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/menu/${b.slug}`}
                      className="mt-6 inline-block slam text-lg text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                    >
                      構成をくわしく →
                    </Link>
                  </div>
                </div>
              </Container>
            </div>
          )
        })}
      </section>

      {/* Sides / Drinks / Add-ons：活版風のリスト（写真は1枚だけ添える） */}
      <section className="border-t-4 border-ink py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <img
                src="/assets/photos/fries.jpg"
                alt="トリュフとパルメザンのフライドポテト"
                loading="lazy"
                width={1400}
                height={2100}
                className="aspect-[3/4] w-full border-4 border-ink object-cover"
              />
            </div>

            <div className="lg:col-span-7">
              <h2 className="slam text-4xl text-ink sm:text-5xl">SIDES</h2>
              <ul className="mt-6">
                {SIDES.map((s) => (
                  <li key={s.en} className="flex items-baseline gap-3 border-b border-line py-4">
                    <span className="font-bold text-ink">{s.name}</span>
                    <span className="text-sm text-mute">{s.body}</span>
                    <span aria-hidden="true" className="mx-1 flex-1 border-b border-dotted border-line" />
                    <span className="slam text-lg text-accent">{s.price}</span>
                  </li>
                ))}
              </ul>

              <h2 className="slam mt-12 text-4xl text-ink sm:text-5xl">DRINKS</h2>
              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {DRINKS.map((d) => (
                  <li key={d.name} className="flex items-baseline gap-3 border-b border-line py-4">
                    <span className="font-bold text-ink">{d.name}</span>
                    <span aria-hidden="true" className="mx-1 flex-1 border-b border-dotted border-line" />
                    <span className="slam text-lg text-accent">{d.price}</span>
                  </li>
                ))}
              </ul>

              <h2 className="slam mt-12 text-3xl text-ink sm:text-4xl">ADD-ONS</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {ADDONS.map((a) => (
                  <li key={a.name} className="border-2 border-ink px-3 py-1.5 text-sm font-bold text-ink">
                    {a.name} <span className="text-accent">{a.price}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-sm leading-relaxed text-mute">{MENU_NOTE}</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">{ALLERGEN_NOTE}</p>
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link to="/order" className="inline-block bg-accent px-10 py-5 text-lg font-black tracking-wider text-accent-ink transition-transform hover:scale-[1.03]">
              注文する →
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
