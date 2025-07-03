/**
 * 共通のAxios APIクライアントインスタンス。
 *
 * - APIサーバーとの通信を一元管理します。
 * - リクエスト/レスポンスのインターセプターで共通処理やエラーハンドリングを実装。
 * - 各サービス層でimportして利用してください。
 *
 * @example
 * import apiClient from '@/services/apiClient'
 * apiClient.get('/users')
 *
 * @returns {import('axios').AxiosInstance} Axiosインスタンス
 */
import axios from 'axios'
import { setupApiMock } from '@/services/apiMock'

// Axiosインスタンス生成
const apiClient = axios.create({
  baseURL: '/api/v1', // APIのベースURL
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000, // タイムアウト: 10秒
})

// モックAPIを有効化
console.log(import.meta.env.MODE)
console.log(import.meta.env.VITE_USE_API_MOCK)
if (import.meta.env.MODE === 'development' || import.meta.env.VITE_USE_API_MOCK === 'true') {
  setupApiMock(apiClient)
}

// リクエストインターセプター
apiClient.interceptors.request.use(
  (config) => {
    // リクエスト送信前の共通処理（例: トークン付与など）
    return config
  },
  (error) => {
    // リクエストエラー時の処理
    return Promise.reject(error)
  },
)

// レスポンスインターセプター
apiClient.interceptors.response.use(
  (response) => {
    // 正常レスポンス時の共通処理
    return response
  },
  (error) => {
    // エラーレスポンス時の共通処理
    // AxiosError型かどうかをチェック
    if (axios.isAxiosError(error)) {
      const { response } = error

      if (response) {
        // サーバーからのレスポンスがある場合
        switch (response.status) {
          case 401:
            // 未認証エラー処理
            // 例: ログインページへのリダイレクトや通知
            console.warn('認証が必要です (401)')
            // TODO: 認証エラー時のリダイレクト処理が必要な場合はここで実装
            // 認証エラー(401)時はログ出力とエラー伝播のみ行い、UI通知やリダイレクトは上位層で実装してください。
            break
          case 403:
            // アクセス権限エラー処理
            console.warn('アクセス権限がありません (403)')
            break
          case 404:
            // 未存在エラー処理
            console.warn('リソースが見つかりません (404)')
            break
          case 500:
            // サーバーエラー処理
            console.error('サーバーエラーが発生しました (500)')
            break
        }
      } else if (error.request && !error.response) {
        // リクエストは送信されたがレスポンスがない場合
        console.error('No response received:', error.request)
        // ※ ここはaxios.isAxiosError(error)がtrueの場合のみ到達する
      } else if (error.request && !error.response) {
        // リクエストは送信されたがレスポンスがない場合
        console.error('No response received:', error.request)
      }
    }

    return Promise.reject(error)
  },
)

export default apiClient
