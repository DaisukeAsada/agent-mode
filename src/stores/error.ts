/**
 * エラー状態管理用Piniaストア
 *
 * - グローバルエラー、通知エラー、成功通知の状態を一元管理します。
 * - 画面全体のエラー表示やトースト通知等に利用してください。
 *
 * @example
 * const errorStore = useErrorStore()
 * errorStore.setGlobalError('致命的なエラー')
 * errorStore.setNotificationError('入力内容に誤りがあります')
 * errorStore.setNotificationSuccess('登録が完了しました')
 */
import { defineStore } from 'pinia'

export const useErrorStore = defineStore('error', {
  state: () => ({
    /** 画面全体で表示する致命的なエラー */
    globalError: null as string | null,
    /** 通知用のエラーメッセージ（トースト等） */
    notificationError: null as string | null,
    /** 通知用の成功メッセージ（トースト等） */
    notificationSuccess: null as string | null,
    /** 通知表示状態 */
    showNotification: false,
  }),

  actions: {
    /**
     * グローバルエラーを設定
     * @param error エラーメッセージ
     */
    setGlobalError(error: string | null) {
      this.globalError = error
    },

    /**
     * 通知用エラーを設定
     * @param error エラーメッセージ
     */
    setNotificationError(error: string | null) {
      this.notificationError = error
      this.notificationSuccess = null
      this.showNotification = !!error
    },

    /**
     * 通知用成功メッセージを設定
     * @param message 成功メッセージ
     */
    setNotificationSuccess(message: string | null) {
      this.notificationSuccess = message
      this.notificationError = null
      this.showNotification = !!message
    },

    /**
     * 通知状態をクリア
     */
    clearNotification() {
      this.notificationError = null
      this.notificationSuccess = null
      this.showNotification = false
    },

    /**
     * 全てのエラー・通知状態をクリア
     */
    clearAllErrors() {
      this.globalError = null
      this.clearNotification()
    },
  },
})
