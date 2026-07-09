import { useState } from 'react'

type Img = { src: string; alt: string }

/**
 * Before / After 比較スライダー。
 * 透明な range input を最前面に重ねることで、ドラッグ・タップ・
 * キーボード（矢印キー）・スクリーンリーダーすべてに対応する。
 */
export default function BeforeAfter({
  before,
  after,
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  className = '',
}: {
  before: Img
  after: Img
  beforeLabel?: string
  afterLabel?: string
  className?: string
}) {
  const [pos, setPos] = useState(50)
  const [focused, setFocused] = useState(false)

  return (
    <div className={`relative select-none overflow-hidden ${className}`}>
      <img
        src={after.src}
        alt={after.alt}
        className="block h-full w-full object-cover"
        draggable={false}
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        aria-hidden="true"
      >
        <img
          src={before.src}
          alt=""
          className="block h-full w-full object-cover"
          draggable={false}
        />
      </div>

      {/* 境界線とハンドル */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-bg ${focused ? 'ring-2 ring-accent' : ''}`}
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bg text-xs font-bold text-ink shadow-lg">
          ⇄
        </span>
      </div>

      <span className="pointer-events-none absolute top-4 left-4 z-10 bg-ink/70 px-3 py-1 text-xs font-bold tracking-[0.2em] text-bg">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 z-10 bg-accent px-3 py-1 text-xs font-bold tracking-[0.2em] text-accent-ink">
        {afterLabel}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label="ビフォーとアフターの境界位置"
        className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}
