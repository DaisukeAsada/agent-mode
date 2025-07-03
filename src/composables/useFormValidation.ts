/**
 * フォームバリデーション用コンポーザブル
 *
 * - 各フィールドのバリデーションルール適用・エラー管理・バリデーション実行を提供
 * - 再利用可能なバリデーションロジック
 *
 * @example
 * const { validateField, validateForm, getFieldError } = useFormValidation()
 */
import { ref, computed } from 'vue'

export interface ValidationRule {
  test: (value: unknown) => boolean
  message: string
}

export function useFormValidation() {
  /** フィールドごとのエラーメッセージ配列 */
  const errors = ref<Record<string, string[]>>({})
  /** 入力済みフラグ */
  const touchedFields = ref<Record<string, boolean>>({})

  /**
   * 単一フィールドのバリデーション
   * @param field フィールド名
   * @param value 値
   * @param rules バリデーションルール配列
   * @returns バリデーション成功ならtrue
   */
  const validateField = (field: string, value: unknown, rules: ValidationRule[]): boolean => {
    touchedFields.value[field] = true
    errors.value[field] = []
    for (const rule of rules) {
      if (!rule.test(value)) {
        errors.value[field].push(rule.message)
      }
    }
    return errors.value[field].length === 0
  }

  /**
   * フィールドをtouched状態にする
   */
  const touchField = (field: string) => {
    touchedFields.value[field] = true
  }

  /**
   * バリデーション状態をリセット
   */
  const resetValidation = () => {
    errors.value = {}
    touchedFields.value = {}
  }

  /**
   * フォーム全体のバリデーション
   * @param form 入力値オブジェクト
   * @param validationRules 各フィールドのバリデーションルール
   * @returns バリデーション成功ならtrue
   */
  const validateForm = (
    form: Record<string, unknown>,
    validationRules: Record<string, ValidationRule[]>,
  ): boolean => {
    let isValid = true
    for (const [field, rules] of Object.entries(validationRules)) {
      const fieldIsValid = validateField(field, form[field], rules)
      if (!fieldIsValid) isValid = false
    }
    return isValid
  }

  /**
   * いずれかのフィールドにエラーがあるか
   */
  const hasErrors = computed(() => {
    return Object.values(errors.value).some((fieldErrors) => fieldErrors.length > 0)
  })

  /**
   * フィールドの最初のエラーメッセージを取得
   */
  const getFieldError = (field: string): string | null => {
    if (!touchedFields.value[field]) return null
    const fieldErrors = errors.value[field] || []
    return fieldErrors.length > 0 ? fieldErrors[0] : null
  }

  return {
    errors,
    touchedFields,
    validateField,
    touchField,
    resetValidation,
    validateForm,
    hasErrors,
    getFieldError,
  }
}
