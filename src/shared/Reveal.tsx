import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * ビューポート進入時のフェードイン（sakurai-shokai の Reveal を強化）。
 * prefers-reduced-motion 時はアニメーションを完全に外して静的に描画する
 * （opacity:0 の初期状態でコンテンツが不可視のまま残る事故を防ぐ）。
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
