import { Link } from 'react-router-dom'
import Meta from '../components/Meta'
import Reveal from '../shared/Reveal'
import { Container } from '../components/ui'
import { ABOUT } from '../data/site'

/* About：少し静か。叫ばない。偽の長い物語にしない。
   なぜ4種/なぜスマッシュ/なぜ自家製ソース/どんな店、を短く具体的に。 */

export default function About() {
  return (
    <>
      <Meta
        title="ABOUT"
        description="PRESS 58 は58号線沿いの小さなガレージで2021年に始めたスマッシュバーガー店。なぜ4種類だけか、なぜスマッシュか、なぜソースは自家製か。（デモサイト）"
      />

      {/* Masthead：控えめ。写真は寄りの生肉で“素材”を語る */}
      <section className="pt-28 pb-14 sm:pt-32">
        <Container width="max-w-4xl">
          <p className="text-sm font-bold tracking-[0.2em] text-accent">ABOUT PRESS 58</p>
          <h1 className="slam mt-3 text-5xl text-ink sm:text-6xl">{ABOUT.lead}</h1>
          <p className="mt-6 leading-loose text-mute">{ABOUT.intro}</p>
        </Container>
      </section>

      {/* 素材の一枚（大きく、静かに） */}
      <section>
        <img
          src="/assets/photos/beef-raw.jpg"
          alt="毎日仕込むビーフ。粗挽きで、握らずにゆるく丸める。"
          loading="lazy"
          width={1400}
          height={933}
          className="aspect-[16/7] w-full object-cover"
        />
        <Container width="max-w-4xl">
          <p className="py-3 text-sm text-mute">毎朝、粗挽きのビーフから。握らず、ゆるく。</p>
        </Container>
      </section>

      {/* 4つの問い（Value ではなく、具体的な理由） */}
      <section className="py-8 sm:py-14">
        <Container width="max-w-4xl">
          <div className="divide-y-2 divide-ink border-y-2 border-ink">
            {ABOUT.points.map((p, i) => (
              <Reveal key={p.head}>
                <div className="grid gap-3 py-10 sm:grid-cols-12 sm:gap-8">
                  <div className="flex items-start gap-3 sm:col-span-5">
                    <span className="slam text-3xl text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <h2 className="slam mt-1 text-2xl leading-tight text-ink sm:text-3xl">{p.head}</h2>
                  </div>
                  <p className="leading-loose text-mute sm:col-span-7">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 静かな締め */}
      <section className="pb-20 sm:pb-28">
        <Container width="max-w-4xl">
          <Reveal>
            <p className="text-lg leading-loose text-ink">
              難しいことはしていません。潰して、焼いて、渡すだけ。
              その一枚を、崩れる前に食べてほしい。
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/the-press" className="slam text-lg text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                作り方を見る →
              </Link>
              <Link to="/visit" className="slam text-lg text-mute underline decoration-line decoration-2 underline-offset-4 hover:text-accent">
                店に行く →
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
