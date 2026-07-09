import type { ReactNode } from 'react'
import Reveal from '../shared/Reveal'

/** ページ幅を props で受ける外枠。ページごとに幅を変えられる。 */
export function Container({
  children,
  width = 'max-w-6xl',
  className = '',
}: {
  children: ReactNode
  width?: string
  className?: string
}) {
  return <div className={`mx-auto ${width} px-5 sm:px-8 ${className}`}>{children}</div>
}

/**
 * セクション見出し（Anton SLAM）。ただし全ページで巨大にしない。
 * size で温度差を作る（home=xl, 落ち着いたページ=md）。
 */
export function SectionHead({
  no,
  en,
  jp,
  size = 'lg',
  dark = false,
  className = '',
}: {
  no?: string
  en: string
  jp?: string
  size?: 'md' | 'lg' | 'xl'
  dark?: boolean
  className?: string
}) {
  const h = size === 'xl' ? 'text-5xl sm:text-7xl' : size === 'lg' ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'
  return (
    <Reveal className={className}>
      <div className="flex items-end gap-3">
        {no && <span className={`slam text-3xl ${dark ? 'text-mustard' : 'text-accent'}`}>{no}</span>}
        <h2 className={`slam ${h} ${dark ? 'text-bg' : 'text-ink'}`}>{en}</h2>
      </div>
      {jp && <p className={`mt-2 font-bold ${dark ? 'text-bg/70' : 'text-mute'}`}>{jp}</p>}
    </Reveal>
  )
}

/** 辛さメーター（0–3） */
export function Heat({ level, className = '' }: { level: number; className?: string }) {
  return (
    <span className={`inline-flex gap-1 ${className}`} aria-label={`辛さ ${level} / 3`}>
      {[0, 1, 2].map((n) => (
        <span key={n} className={`h-2.5 w-5 ${n < level ? 'bg-accent' : 'bg-line'}`} aria-hidden="true" />
      ))}
    </span>
  )
}
