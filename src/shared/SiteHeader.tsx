import { useState } from 'react'
import type { ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export type NavItem = { label: string; href: string }

/**
 * 全デモサイト共通ヘッダー（sakurai-shokai の Header を単一ページ用にトークン化）。
 * 色・書体はサイト側の @theme トークン（bg / ink / mute / line / accent）で決まる。
 * スクロールで背景が浮き上がる固定ヘッダー + モバイル開閉メニュー。
 */
export default function SiteHeader({
  brand,
  items,
  cta,
  solidHeader = false,
}: {
  brand: ReactNode
  items: NavItem[]
  cta?: ReactNode
  /** ダークなHeroに重ねるサイト用に、最初から背景を出す（透明ヘッダーにしない）。 */
  solidHeader?: boolean
}) {
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 120], [solidHeader ? 0.96 : 0, 0.96])
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 border-b border-line bg-bg/95 backdrop-blur-md"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#top" className="shrink-0" onClick={() => setOpen(false)}>
          {brand}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="メイン">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-ink/75 transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {cta && <div className="hidden sm:block">{cta}</div>}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={`block h-px w-6 bg-ink transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`block h-px w-6 bg-ink transition-opacity duration-300 ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-px w-6 bg-ink transition-transform duration-300 ${open ? '-translate-y-[9.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-label="モバイルメニュー"
          className="absolute inset-x-0 top-full border-b border-line bg-bg/98 backdrop-blur-lg lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            {items.map((item) => (
              <li key={item.href} className="border-b border-line/60 last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-1 py-4 text-lg text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            {cta && (
              <li className="pt-5 pb-2" onClick={() => setOpen(false)}>
                {cta}
              </li>
            )}
          </ul>
        </motion.nav>
      )}
    </header>
  )
}
