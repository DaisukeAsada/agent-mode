/**
 * APIエラー共通ハンドリング用コンポーザブル
 *
 * - AxiosエラーやHTTPステータスごとのエラー処理を一元化
 * - エラーストアと連携し、ユーザーへの通知を実現
 *
 * @example
 * const { handleApiError } = useApiError()
 * try { ... } catch (e) { handleApiError(e) }
 */
import { useErrorStore } from '@/stores/error'
import { AxiosError } from 'axios'

export function useApiError() {
  const errorStore = useErrorStore()

  /**
   * APIエラーをハンドリングし、適切な通知を行う
   * @param error 捕捉したエラー
   */
  const handleApiError = (error: unknown) => {
    if (!(error instanceof Error)) {
      errorStore.setNotificationError('不明なエラーが発生しました')
      return
    }
    if (!(error instanceof AxiosError) || !error.response) {
      errorStore.setNotificationError('ネットワークエラーが発生しました')
      return
    }
    const { status, data } = error.response
    switch (status) {
      case 400:
        errorStore.setNotificationError(data.message || 'リクエストに問題があります')
        break
      case 401:
        errorStore.setNotificationError('認証が必要です')
        // 必要に応じて認証画面へリダイレクト
        break
      case 403:
        errorStore.setNotificationError('このリソースにアクセスする権限がありません')
        break
      case 404:
        errorStore.setNotificationError('リソースが見つかりません')
        break
      case 409:
        errorStore.setNotificationError('リソースが既に存在します')
        break
      case 422:
        handleValidationErrors(data)
        break
      case 500:
      case 502:
      case 503:
        errorStore.setNotificationError(
          'サーバーエラーが発生しました。時間をおいて再度お試しください',
        )
        break
      default:
        errorStore.setNotificationError(`エラーが発生しました (${status})`)
    }
  }

  /**
   * バリデーションエラー詳細を通知
   * @param data サーバーレスポンスデータ
   */
  const handleValidationErrors = (data: unknown) => {
    if (
      typeof data === 'object' &&
      data !== null &&
      'errors' in data &&
      typeof (data as { errors: unknown }).errors === 'object'
    ) {
      const errorsObj = (data as { errors: Record<string, string[]> }).errors
      const messages = Object.values(errorsObj).flat()
      if (messages.length > 0) {
        errorStore.setNotificationError(messages.join('\n'))
      } else {
        errorStore.setNotificationError('入力内容に誤りがあります')
      }
    } else if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof (data as { message?: string }).message === 'string'
    ) {
      errorStore.setNotificationError(
        (data as { message: string }).message || '入力内容に誤りがあります',
      )
    } else {
      errorStore.setNotificationError('入力内容に誤りがあります')
    }
  }

  return {
    handleApiError,
  }
}
