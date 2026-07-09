import { useState } from 'react'

export type FaqItem = { q: string; a: string }

/**
 * アクセシブルな FAQ アコーディオン（CSS grid-rows によるアニメーション、
 * prefers-reduced-motion では transition が短絡しても崩れない）。
 */
export default function Faq({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const open = openIndex === i
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-start justify-between gap-6 py-5 text-left"
            >
              <span className="text-base font-medium leading-relaxed text-ink sm:text-lg">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={`mt-1 shrink-0 text-accent transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-45' : ''}`}
              >
                ＋
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
              style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-10 leading-loose text-mute">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
