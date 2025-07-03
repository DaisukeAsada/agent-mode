/**
 * バリデーションルール定義ユーティリティ
 *
 * - required: 必須チェック
 * - maxLength: 最大文字数
 * - minLength: 最小文字数
 * - email: メール形式
 * - alphaNum: 英数字のみ
 */
export const required = (fieldName: string) => ({
  test: (v: unknown) => v !== undefined && v !== null && v !== '',
  message: `${fieldName}は必須です`,
})

export const maxLength = (fieldName: string, max: number) => ({
  test: (v: unknown) => (typeof v === 'string' ? v.length <= max : true),
  message: `${fieldName}は${max}文字以内で入力してください`,
})

export const minLength = (fieldName: string, min: number) => ({
  test: (v: unknown) => (typeof v === 'string' ? v.length >= min : true),
  message: `${fieldName}は${min}文字以上で入力してください`,
})

export const email = () => ({
  test: (v: unknown) => (typeof v === 'string' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : true),
  message: '有効なメールアドレスを入力してください',
})

export const alphaNum = (fieldName: string) => ({
  test: (v: unknown) => (typeof v === 'string' ? /^[a-zA-Z0-9]+$/.test(v) : true),
  message: `${fieldName}は英数字のみ使用できます`,
})
