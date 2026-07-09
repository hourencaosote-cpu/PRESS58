import type { ReactNode } from 'react'

/** フォーム共通: ラベル + 必須/任意バッジ + エラー表示付きフィールド（トークン化済み） */
export function Field({
  label,
  required = false,
  error,
  input,
}: {
  label: string
  required?: boolean
  error?: string
  input: ReactNode
}) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 text-sm font-medium text-ink">
        {label}
        {required ? (
          <span className="bg-accent px-2 py-0.5 text-xs font-bold text-accent-ink">
            必須
          </span>
        ) : (
          <span className="bg-line px-2 py-0.5 text-xs text-mute">任意</span>
        )}
      </span>
      <span className="mt-2 block">{input}</span>
      {error && (
        <span role="alert" className="mt-1.5 block text-sm font-medium text-accent">
          {error}
        </span>
      )}
    </label>
  )
}

/** フォーム共通: 入力欄クラス（エラー時はアクセント色ボーダー） */
export function inputClass(hasError: boolean) {
  return `w-full border bg-surface px-4 py-3.5 text-base text-ink placeholder:text-mute/60 outline-none transition-colors focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40 ${
    hasError ? 'border-accent' : 'border-line'
  }`
}
