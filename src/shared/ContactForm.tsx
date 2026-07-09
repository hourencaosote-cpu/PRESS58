import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Field, inputClass } from './Field'
import {
  validateEmail,
  validateName,
  validatePhone,
  validateRequiredText,
} from './validation'

type FormValues = {
  name: string
  phone: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = {
  name: '',
  phone: '',
  email: '',
  message: '',
}

/**
 * 汎用お問い合わせフォーム（sakurai-shokai の ContactForm をトークン化・props 化）。
 * クライアント側バリデーション + サンクス表示まで。実送信は未接続（デモ用）。
 */
export default function ContactForm({
  phoneHref,
  phoneDisplay,
  messageLabel = 'ご相談内容',
  messagePlaceholder,
  note = '24時間受付。2営業日以内に担当者よりご連絡いたします。',
  submitLabel = '送信する',
  thanksMessage = 'お問い合わせを受け付けました。2営業日以内にご連絡いたします。',
}: {
  phoneHref: string
  phoneDisplay: string
  messageLabel?: string
  messagePlaceholder?: string
  note?: string
  submitLabel?: string
  thanksMessage?: string
}) {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange =
    (key: keyof FormValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }))
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
    }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: FormErrors = Object.fromEntries(
      Object.entries({
        name: validateName(values.name),
        phone: validatePhone(values.phone),
        email: validateEmail(values.email),
        message: validateRequiredText(values.message, `${messageLabel}を入力してください。`),
      }).filter(([, v]) => v !== undefined),
    )
    setErrors(next)
    if (Object.keys(next).length > 0) return
    // デモ用: バックエンド送信は未接続
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div role="status" className="border border-accent/40 bg-surface p-10 text-center">
        <p className="font-display text-sm tracking-[0.3em] text-accent">THANK YOU</p>
        <h3 className="mt-3 text-xl font-bold text-ink">送信が完了しました</h3>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-mute">{thanksMessage}</p>
        <a
          href={phoneHref}
          className="mt-8 inline-block bg-accent px-8 py-4 text-lg font-bold text-accent-ink transition-opacity hover:opacity-85"
        >
          {phoneDisplay}
        </a>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="border border-line bg-surface p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="お名前"
          required
          error={errors.name}
          input={
            <input
              type="text"
              value={values.name}
              onChange={handleChange('name')}
              autoComplete="name"
              aria-invalid={!!errors.name}
              className={inputClass(!!errors.name)}
            />
          }
        />
        <Field
          label="電話番号"
          required
          error={errors.phone}
          input={
            <input
              type="tel"
              value={values.phone}
              onChange={handleChange('phone')}
              autoComplete="tel"
              aria-invalid={!!errors.phone}
              className={inputClass(!!errors.phone)}
            />
          }
        />
      </div>

      <div className="mt-6">
        <Field
          label="メールアドレス"
          error={errors.email}
          input={
            <input
              type="email"
              value={values.email}
              onChange={handleChange('email')}
              autoComplete="email"
              aria-invalid={!!errors.email}
              className={inputClass(!!errors.email)}
            />
          }
        />
      </div>

      <div className="mt-6">
        <Field
          label={messageLabel}
          required
          error={errors.message}
          input={
            <textarea
              value={values.message}
              onChange={handleChange('message')}
              rows={6}
              aria-invalid={!!errors.message}
              className={inputClass(!!errors.message)}
              placeholder={messagePlaceholder}
            />
          }
        />
      </div>

      <button
        type="submit"
        className="mt-8 w-full bg-accent px-8 py-4 text-base font-bold text-accent-ink transition-opacity hover:opacity-85 sm:w-auto sm:px-14"
      >
        {submitLabel}
      </button>
      <p className="mt-4 text-xs leading-relaxed text-mute">{note}</p>
    </form>
  )
}
