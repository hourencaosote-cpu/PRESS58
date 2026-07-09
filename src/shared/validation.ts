/** フォーム共通のクライアント側バリデーション（sakurai-shokai より流用） */

export function validateName(value: string): string | undefined {
  if (!value.trim()) return 'お名前を入力してください。'
  return undefined
}

export function validatePhone(value: string): string | undefined {
  const digits = value.replace(/[^0-9]/g, '')
  if (!digits) return '電話番号を入力してください。'
  if (!/^0\d{9,10}$/.test(digits)) {
    return '電話番号の形式が正しくありません（例: 011-000-0000）。'
  }
  return undefined
}

export function validateEmail(value: string): string | undefined {
  if (value.trim() && !/^\S+@\S+\.\S+$/.test(value.trim())) {
    return 'メールアドレスの形式が正しくありません。'
  }
  return undefined
}

export function validateRequiredText(
  value: string,
  message: string,
): string | undefined {
  if (!value.trim()) return message
  return undefined
}
