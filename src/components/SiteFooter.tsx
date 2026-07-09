import { Link } from 'react-router-dom'
import { NAV, SHOP } from '../data/site'

export default function SiteFooter() {
  return (
    <footer className="bg-black">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <Link to="/" className="slam text-6xl text-bg sm:text-8xl">
          PRESS<span className="text-accent"> 58</span>
        </Link>
        <p className="mt-2 text-sm font-bold tracking-[0.2em] text-mustard">{SHOP.tagline}</p>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          <nav aria-label="フッター">
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm font-bold text-bg/70 transition-colors hover:text-mustard">
                  HOME
                </Link>
              </li>
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm font-bold text-bg/70 transition-colors hover:text-mustard">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/order" className="text-sm font-bold text-bg/70 transition-colors hover:text-mustard">
                  ORDER
                </Link>
              </li>
            </ul>
          </nav>

          <address className="text-sm not-italic leading-relaxed text-bg/60 sm:col-span-2">
            {SHOP.address}
            <br />
            <a href={SHOP.phoneHref} className="text-bg/80 hover:text-mustard">
              {SHOP.phone}
            </a>
            ｜{SHOP.hours}（{SHOP.closed}休）
            <br />
            Instagram {SHOP.instagram}
          </address>
        </div>

        <p className="mt-12 text-xs tracking-wider text-bg/40">
          本サイトはデザインデモンストレーション用の架空店舗サイトです。&copy; PRESS 58
        </p>
      </div>
    </footer>
  )
}
