/** ユーザーマスタ管理システムの型定義 */

export interface User {
  userId: string
  userName: string
  email: string
  deleted: boolean
  createdAt: string
  updatedAt: string
}

export interface UserInput {
  userName: string
  email: string
  deleted: boolean
}
