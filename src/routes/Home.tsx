import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Meta from '../components/Meta'
import Reveal from '../shared/Reveal'
import { Container } from '../components/ui'
import { BURGERS, MARQUEE_WORDS, SHOP } from '../data/site'

/* Home：一番強い。ただし長すぎない。写真を主役にし、巨大タイポは写真を殺さない。 */

export default function Home() {
  const reduce = useReducedMotion()
  const ease: [number, number, number, number] = [0.34, 1.2, 0.64, 1]
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS]

  return (
    <>
      <Meta
        title=""
        description="沖縄・那覇のスマッシュバーガー PRESS 58。潰して、焼いて、かぶりつけ。看板の4つ、自家製ソース、鉄板で広げるカリカリの縁。（デモサイト）"
      />

      {/* ─── HERO：本物のバーガー写真が主役。タイポは重ねるが殺さない ─── */}
      <section className="relative h-[92svh] min-h-[560px] overflow-hidden bg-black">
        <img
          src="/assets/photos/hero.jpg"
          alt="鉄板で焼いた PRESS 58 のスマッシュバーガー。とろけるチーズとカリカリの縁。"
          className={`absolute inset-0 h-full w-full object-cover photo-warm ${reduce ? '' : 'ken-burns'}`}
          fetchPriority="high"
          width={1400}
          height={933}
        />
        <div className="photo-scrim absolute inset-0" />

        <Container className="relative flex h-full flex-col justify-end pb-14 sm:pb-20">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.3em] text-mustard"
          >
            SMASH BURGER · NAHA · EST. 2021
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="slam mt-3 max-w-4xl text-6xl leading-[0.95] text-bg sm:text-8xl"
          >
            潰して、焼いて、
            <br />
            かぶりつけ。
          </motion.h1>
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link to="/menu" className="bg-accent px-8 py-4 text-base font-black tracking-wider text-accent-ink transition-transform hover:scale-[1.03]">
              メニューを見る
            </Link>
            <Link to="/order" className="border-2 border-bg px-8 py-4 text-base font-black tracking-wider text-bg transition-colors hover:bg-bg hover:text-ink">
              注文する
            </Link>
          </motion.div>
        </Container>
      </section>

      {/* ─── MARQUEE：ブランドの合図。Home に一度だけ ─── */}
      <div className="overflow-hidden border-y-4 border-ink bg-accent py-3">
        <div className="marquee">
          {row.map((w, i) => (
            <span key={i} className="slam flex items-center whitespace-nowrap px-8 text-2xl text-accent-ink sm:text-3xl">
              {w}
              <span aria-hidden="true" className="ml-8 text-mustard">
                ★
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ─── SIGNATURE：4つの看板。写真で見せて、詳細へ送る ─── */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-accent">THE FOUR</p>
              <h2 className="slam mt-2 text-4xl text-ink sm:text-5xl">看板は、4つだけ。</h2>
            </div>
            <Link to="/menu" className="slam text-lg text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              MENU 全部見る →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {BURGERS.map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.05}>
                <Link to={`/menu/${b.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden border-4 border-ink bg-black">
                    <img
                      src={b.photo}
                      alt={`${b.jp}（${b.en}）`}
                      loading="lazy"
                      width={1400}
                      height={1050}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="slam absolute top-3 left-3 bg-accent px-3 py-1 text-2xl text-accent-ink">{b.no}</span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <h3 className="slam text-2xl text-ink group-hover:text-accent sm:text-3xl">{b.en}</h3>
                    <span className="slam text-xl text-ink">{b.price}</span>
                  </div>
                  <p className="mt-1 font-bold text-mute">{b.jp}・{b.tagline}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── THE PRESS PREVIEW：なぜこのバーガーか、を短く ─── */}
      <section className="bg-black">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[300px] lg:min-h-[460px]">
            <img
              src="/assets/photos/burger-macro.jpg"
              alt="スマッシュバーガーの断面。カリカリに焼いた縁ととろけたチーズ。"
              loading="lazy"
              width={1400}
              height={933}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:py-24">
            <Reveal>
              <p className="text-sm font-bold tracking-[0.2em] text-mustard">THE PRESS</p>
              <h2 className="slam mt-3 text-4xl text-bg sm:text-5xl">縁の、カリカリ。</h2>
              <p className="mt-5 max-w-md leading-loose text-bg/75">
                厚いパティは肉汁を閉じ込める。薄く潰したパティは「縁の焦げ」を作れる。
                私たちが好きなのは、その香ばしさ。だから毎回、鉄板に押しつけます。
              </p>
              <Link to="/the-press" className="mt-8 inline-block slam text-lg text-mustard underline decoration-2 underline-offset-4 hover:text-bg">
                作り方を見る →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── ATMOSPHERE + VISIT：店の空気と、行き方 ─── */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <img
                src="/assets/photos/interior.jpg"
                alt="PRESS 58 の店内。オープンキッチンと鉄板。"
                loading="lazy"
                width={1400}
                height={933}
                className="aspect-[3/2] w-full border-4 border-ink object-cover"
              />
            </Reveal>
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-sm font-bold tracking-[0.2em] text-accent">VISIT</p>
                <h2 className="slam mt-2 text-4xl text-ink sm:text-5xl">松尾の、角。</h2>
                <p className="mt-5 leading-loose text-mute">
                  国道58号線からすぐ。カウンターに座って、10分で食べて帰ってもいい。
                  焼きたてを崩さず出す、それだけの店です。
                </p>
                <dl className="mt-6 space-y-1 text-sm text-ink">
                  <div className="flex gap-3">
                    <dt className="w-16 font-bold text-mute">営業</dt>
                    <dd>{SHOP.hours}（{SHOP.closed}休）</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-16 font-bold text-mute">場所</dt>
                    <dd>{SHOP.address}</dd>
                  </div>
                </dl>
                <div className="mt-7 flex flex-wrap gap-4">
                  <Link to="/visit" className="border-2 border-ink px-6 py-3 text-sm font-black tracking-wider text-ink transition-colors hover:bg-ink hover:text-bg">
                    アクセス
                  </Link>
                  <Link to="/order" className="bg-accent px-6 py-3 text-sm font-black tracking-wider text-accent-ink transition-transform hover:scale-[1.03]">
                    注文する
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
