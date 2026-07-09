import { Link } from 'react-router-dom'
import Meta from '../components/Meta'
import { Container } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <Meta title="ページが見つかりません" description="お探しのページは移動または削除された可能性があります。" />
      <div className="bg-black">
        <Container width="max-w-2xl" className="flex min-h-[80svh] flex-col justify-center py-32">
          <p className="slam text-[28vw] leading-none text-mustard/20 sm:text-[16rem]">404</p>
          <h1 className="slam -mt-4 text-5xl text-bg sm:text-6xl">こぼした？</h1>
          <p className="mt-5 leading-relaxed text-bg/70">
            そのページは見当たりません。落ちたパティは戻せないけど、メニューはこちら。
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/menu" className="bg-accent px-7 py-4 text-sm font-black tracking-wider text-accent-ink">
              MENU を見る
            </Link>
            <Link to="/" className="border-2 border-bg px-7 py-4 text-sm font-black tracking-wider text-bg hover:bg-bg hover:text-ink">
              HOME へ
            </Link>
          </div>
        </Container>
      </div>
    </>
  )
}
