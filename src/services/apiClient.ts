import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000, // 10秒
})

// リクエストインターセプター
apiClient.interceptors.request.use(
  (config) => {
    // ここでリクエスト前の処理を行う
    // 例: トークンの追加など
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// レスポンスインターセプター
apiClient.interceptors.response.use(
  (response) => {
    // ここで正常レスポンスの処理を行う
    return response
  },
  (error) => {
    // エラーレスポンスの処理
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

/**
 * 共通のAxios APIクライアントインスタンス。
 *
 * @description
 * AxiosのインスタンスとしてAPIサーバーとの通信を行います。
 * 各サービスでimportしてAPI通信に利用してください。
 *
 * @example
 * import apiClient from '@/services/apiClient'
 * apiClient.get('/users')
 * @returns {import('axios').AxiosInstance} Axiosインスタンス
 */
export default apiClient
