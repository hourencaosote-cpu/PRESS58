import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { NAV, SHOP } from '../data/site'

/**
 * PRESS 58 固有のグローバルナビ。
 * shared-ui は変更せず、React Router対応版をサイト側で管理する。
 */
export default function SiteNav() {
  const { scrollY } = useScroll()

  const shadow = useTransform(
    scrollY,
    [0, 80],
    [
      '0 0 0 rgba(0,0,0,0)',
      '0 2px 0 rgba(23,19,16,0.12)',
    ],
  )

  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  // ページ移動後はメニューを閉じる
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // メニュー表示中は背景スクロールを止める
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Escapeキーでメニューを閉じる
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <>
      <motion.header
        style={{ boxShadow: shadow }}
        className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-bg/95 backdrop-blur"
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-[68px] sm:px-8">
          <Link to="/" aria-label="PRESS 58 トップへ">
            <span className="slam text-2xl text-ink">
              PRESS<span className="text-accent"> 58</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="メイン"
          >
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `slam text-lg tracking-wide transition-colors ${
                    isActive
                      ? 'text-accent'
                      : 'text-ink hover:text-accent'
                  }`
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
              onClick={() => setOpen((current) => !current)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={
                open ? 'メニューを閉じる' : 'メニューを開く'
              }
              className="relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
            >
              <span
                className={`block h-0.5 w-6 bg-ink transition-transform duration-300 ${
                  open ? 'translate-y-2 rotate-45' : ''
                }`}
              />

              <span
                className={`block h-0.5 w-6 bg-ink transition-opacity duration-300 ${
                  open ? 'opacity-0' : ''
                }`}
              />

              <span
                className={`block h-0.5 w-6 bg-ink transition-transform duration-300 ${
                  open ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {open && (
        <motion.nav
          id="mobile-menu"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          aria-label="モバイルメニュー"
          className="fixed inset-x-0 bottom-0 top-16 z-[60] overflow-y-auto bg-black sm:top-[68px] lg:hidden"
        >
          <ul className="flex flex-col px-5 pt-6">
            {NAV.map((item) => (
              <li
                key={item.to}
                className="border-b border-bg/15"
              >
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `slam block py-5 text-4xl ${
                      isActive ? 'text-accent' : 'text-bg'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="px-5 pb-10 pt-8">
            <Link
              to="/order"
              onClick={() => setOpen(false)}
              className="block bg-accent py-4 text-center text-lg font-black tracking-wider text-accent-ink"
            >
              注文する
            </Link>

            <a
              href={SHOP.phoneHref}
              className="mt-4 block text-center slam text-2xl text-mustard"
            >
              {SHOP.phone}
            </a>
          </div>
        </motion.nav>
      )}
    </>
  )
}
