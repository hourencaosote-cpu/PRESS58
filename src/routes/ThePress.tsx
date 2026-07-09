import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Meta from '../components/Meta'
import { Container } from '../components/ui'
import { PRESS_STEPS } from '../data/site'

/* THE PRESS：この店の“らしさ”。ここだけ熱量高め・写真主役の工程。
   他ページより動かすが、全要素は動かさない。 */

export default function ThePress() {
  const reduce = useReducedMotion()
  const ease: [number, number, number, number] = [0.34, 1.2, 0.64, 1]

  return (
    <>
      <Meta
        title="THE PRESS"
        description="PRESS 58 のスマッシュの作り方。肉玉→潰す→焼く→重ねる→かぶりつく。鉄板でカリカリの縁を作る5工程を写真で。（デモサイト）"
      />

      {/* Intro：黒地に巨大タイポ */}
      <section className="bg-black pt-28 pb-16 sm:pt-32">
        <Container>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-bold tracking-[0.3em] text-mustard"
          >
            HOW WE SMASH
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="slam mt-3 text-6xl leading-[0.9] text-bg sm:text-8xl"
          >
            30秒で、
            <br />
            縁ができる。
          </motion.h1>
          <p className="mt-6 max-w-xl leading-loose text-bg/70">
            スマッシュバーガーは、押しつける秒数がすべて。肉玉から食べ頃まで、5工程を隠さず見せます。
          </p>
        </Container>
      </section>

      {/* 5工程：写真フルブリード＋巨大な語。左右交互 */}
      {PRESS_STEPS.map((s, i) => {
        const reversed = i % 2 === 1
        return (
          <section key={s.no} className="bg-black">
            <div className="grid lg:grid-cols-2">
              {/* 写真 */}
              <div className={`relative min-h-[280px] lg:min-h-[540px] ${reversed ? 'lg:order-2' : ''}`}>
                <img
                  src={s.photo}
                  alt={`${s.word}（${s.jp}）の工程`}
                  loading="lazy"
                  width={1400}
                  height={933}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="slam absolute bottom-3 left-4 text-[16vw] leading-none text-bg/15 lg:text-[10rem]">
                  {s.no}
                </span>
              </div>

              {/* テキスト */}
              <div className={`flex flex-col justify-center px-5 py-14 sm:px-10 lg:py-20 ${reversed ? 'lg:order-1' : ''}`}>
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: reversed ? 24 : -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-15% 0px' }}
                  transition={{ duration: 0.6, ease }}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="slam text-2xl text-mustard">STEP {s.no}</span>
                  </div>
                  <h2 className="slam mt-2 text-6xl text-bg sm:text-7xl">{s.word}</h2>
                  <p className="mt-1 text-xl font-bold text-accent">{s.jp}</p>
                  <p className="mt-5 max-w-md leading-loose text-bg/75">{s.body}</p>
                </motion.div>
              </div>
            </div>
          </section>
        )
      })}

      {/* 締め：注文へ */}
      <section className="bg-accent py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="slam text-4xl text-accent-ink sm:text-6xl">焼きたてを、3分以内に。</h2>
          <p className="mt-4 font-bold text-accent-ink/80">だから作り置きはしない。来て、かぶりついてほしい。</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/menu" className="bg-black px-8 py-4 text-base font-black tracking-wider text-bg transition-transform hover:scale-[1.03]">
              メニューを見る
            </Link>
            <Link to="/order" className="border-2 border-black px-8 py-4 text-base font-black tracking-wider text-black hover:bg-black hover:text-bg">
              注文する
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
