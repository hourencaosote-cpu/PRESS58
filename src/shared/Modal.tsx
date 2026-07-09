import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * アクセシブルなモーダル。Esc / 背景クリック / ×ボタンで閉じる。
 * 開いている間は body スクロールをロックし、パネルへフォーカスを移す。
 * 閉じる動作は exit アニメーションに依存しない（確実に即時アンマウント）。
 */
export default function Modal({
  open,
  onClose,
  label,
  children,
  maxWidth = 'max-w-3xl',
}: {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
  maxWidth?: string
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        initial={reduce ? false : { opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[92vh] w-full overflow-y-auto bg-bg outline-none ${maxWidth}`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center bg-ink/80 text-xl text-bg transition-opacity hover:opacity-80"
        >
          ×
        </button>
        {children}
      </motion.div>
    </motion.div>
  )
}
