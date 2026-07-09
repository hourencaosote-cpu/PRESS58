import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { NAV, SHOP } from '../data/site'

/**
 * PRESS 58 固有のグローバルナビ。
 * shared-ui の SiteHeader は <a href> 前提のため、ルーター遷移 + アクティブ表示に
 * 対応した版をサイト側で持つ（shared-ui は変更しない）。
 * ヘッダーは常にソリッド（クリーム地）で、暗いHeroに重ねても読める。
 */
export default function SiteNav() {
  const { scrollY } = useScroll()
  const shadow = useTransform(scrollY, [0, 80], ['0 0 0 rgba(0,0,0,0)', '0 2px 0 rgba(23,19,16,0.12)'])
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header style={{ boxShadow: shadow }} className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-[68px] sm:px-8">
        <Link to="/" aria-label="PRESS 58 トップへ">
          <span className="slam text-2xl text-ink">
            PRESS<span className="text-accent"> 58</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="メイン">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `slam text-lg tracking-wide transition-colors ${isActive ? 'text-accent' : 'text-ink hover:text-accent'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/order"
            className="hidden bg-accent px-5 py-2.5 text-sm font-black tracking-wider text-accent-ink transition-transform hover:scale-[1.03] sm:block"
          >
            注文する
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={`block h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
            <span className={`block h-0.5 w-6 bg-ink transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? '-translate-y-[10px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* モバイル: 黒地のドロワー（Drawer的な全面メニュー）。
          AnimatePresence の exit 残留を避けるため条件レンダリング＋クリックで明示クローズ。 */}
      {open && (
        <motion.nav
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          aria-label="モバイルメニュー"
          className="fixed inset-0 top-16 overflow-y-auto bg-black lg:hidden"
        >
          <ul className="flex flex-col px-5 pt-6">
            {NAV.map((item) => (
              <li key={item.to} className="border-b border-bg/15">
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `slam block py-5 text-4xl ${isActive ? 'text-accent' : 'text-bg'}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="px-5 pt-8 pb-10">
            <Link to="/order" onClick={() => setOpen(false)} className="block bg-accent py-4 text-center text-lg font-black tracking-wider text-accent-ink">
              注文する
            </Link>
            <a href={SHOP.phoneHref} className="mt-4 block text-center slam text-2xl text-mustard">
              {SHOP.phone}
            </a>
          </div>
        </motion.nav>
      )}
    </motion.header>
  )
}
