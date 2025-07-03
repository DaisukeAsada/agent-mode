/**
 * ユーザーマスタ管理システムの型定義
 *
 * User: ユーザー情報の型
 * UserInput: ユーザー新規作成・更新時の入力型
 */

export interface User {
  /** ユーザーID（主キー） */
  userId: string
  /** ユーザー名 */
  userName: string
  /** メールアドレス */
  email: string
  /** 論理削除フラグ */
  deleted: boolean
  /** 作成日時（ISO8601文字列） */
  createdAt: string
  /** 更新日時（ISO8601文字列） */
  updatedAt: string
}

export interface UserInput {
  /** ユーザー名 */
  userName: string
  /** メールアドレス */
  email: string
  /** 論理削除フラグ */
  deleted: boolean
}
