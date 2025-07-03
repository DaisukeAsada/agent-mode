/**
 * ユーザーAPIサービス
 *
 * ユーザー情報の取得・登録・更新・削除を行うAPI呼び出し関数群。
 * 各メソッドはPromiseを返し、API通信には共通のapiClientを利用します。
 *
 * @example
 * import { userApi } from '@/services/userApi'
 * const users = await userApi.getAll()
 */
import apiClient from './apiClient'
import type { User, UserInput } from '@/types'

export const userApi = {
  /**
   * ユーザー一覧を取得
   * @returns Promise<User[]>
   */
  getAll: () => apiClient.get<User[]>('/users'),

  /**
   * ユーザーIDで個別ユーザーを取得
   * @param userId ユーザーID
   * @returns Promise<User>
   */
  getById: (userId: string) => apiClient.get<User>(`/users/${userId}`),

  /**
   * ユーザー新規作成
   * @param user ユーザー入力情報
   * @returns Promise<User>
   */
  create: (user: UserInput) => apiClient.post<User>('/users', user),

  /**
   * ユーザー情報を更新
   * @param userId ユーザーID
   * @param user ユーザー入力情報
   * @returns Promise<User>
   */
  update: (userId: string, user: UserInput) => apiClient.put<User>(`/users/${userId}`, user),

  /**
   * ユーザーを論理削除
   * @param userId ユーザーID
   * @returns Promise<void>
   */
  delete: (userId: string) => apiClient.delete(`/users/${userId}`),
}
