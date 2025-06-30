# ユーザマスタ管理システム 詳細設計書

## 画面詳細設計

### 1. ユーザー一覧画面 (UserList.vue)

#### 機能

- ユーザーの一覧表示
- ユーザー詳細画面への遷移
- 新規ユーザー登録画面への遷移

#### 画面項目

| 項目             | 種類     | 説明                     |
| ---------------- | -------- | ------------------------ |
| ヘッダー         | テキスト | "ユーザー一覧"           |
| 新規作成ボタン   | ボタン   | クリックで登録画面に遷移 |
| ユーザーテーブル | テーブル | ユーザー情報一覧         |
| - ユーザーID     | テキスト | ユーザーの識別子         |
| - ユーザー名     | テキスト | ユーザーの名前           |
| - メールアドレス | テキスト | ユーザーのメールアドレス |
| - 作成日時       | テキスト | ユーザー作成日時         |
| - 更新日時       | テキスト | ユーザー更新日時         |
| - 詳細ボタン     | ボタン   | クリックで詳細画面に遷移 |

#### イベントと処理フロー

1. **画面初期表示**
   - ユーザー一覧をAPIから取得
   - テーブルに表示
2. **検索実行**

   - 入力値でユーザー一覧をフィルタリング
   - テーブルを更新

3. **新規作成ボタンクリック**

   - ユーザー登録画面へ遷移

4. **詳細ボタンクリック**
   - 選択したユーザーの詳細画面へ遷移

### 2. ユーザー詳細画面 (UserDetail.vue)

#### 機能

- ユーザー情報の詳細表示
- ユーザー編集画面への遷移
- ユーザーの削除
- 一覧画面への戻り

#### 画面項目

| 項目               | 種類             | 説明                                     |
| ------------------ | ---------------- | ---------------------------------------- |
| ヘッダー           | テキスト         | "ユーザー詳細"                           |
| 戻るボタン         | ボタン           | クリックで一覧画面に戻る                 |
| 編集ボタン         | ボタン           | クリックで編集画面に遷移                 |
| 削除ボタン         | ボタン           | クリックでユーザー削除確認ダイアログ表示 |
| ユーザー情報       | フォームグループ | ユーザー情報の表示                       |
| - ユーザーID       | テキスト         | ユーザーの識別子                         |
| - ユーザー名       | テキスト         | ユーザーの名前                           |
| - メールアドレス   | テキスト         | ユーザーのメールアドレス                 |
| - 削除フラグ       | チェックボックス | ユーザーの削除状態（読み取り専用）       |
| - 作成日時         | テキスト         | ユーザー作成日時                         |
| - 更新日時         | テキスト         | ユーザー更新日時                         |
| 削除確認ダイアログ | ダイアログ       | ユーザー削除の確認                       |

#### イベントと処理フロー

1. **画面初期表示**

   - URLのユーザーIDからユーザー情報をAPIから取得
   - フォームに表示

2. **編集ボタンクリック**

   - ユーザー編集画面へ遷移

3. **削除ボタンクリック**

   - 削除確認ダイアログを表示

4. **削除確認**

   - APIを呼び出してユーザーを削除
   - 成功時: 一覧画面に戻る
   - 失敗時: エラーメッセージを表示

5. **戻るボタンクリック**
   - ユーザー一覧画面へ遷移

### 3. ユーザー登録/編集画面 (UserForm.vue)

#### 機能

- 新規ユーザー登録
- 既存ユーザーの情報更新
- フォーム入力のバリデーション

#### 画面項目

| 項目                 | 種類             | 説明                                       |
| -------------------- | ---------------- | ------------------------------------------ |
| ヘッダー             | テキスト         | "ユーザー登録" または "ユーザー編集"       |
| 戻るボタン           | ボタン           | クリックで前の画面に戻る                   |
| ユーザー情報フォーム | フォーム         | ユーザー情報の入力                         |
| - ユーザーID         | テキスト入力     | ユーザーの識別子（新規登録時のみ編集可能） |
| - ユーザー名         | テキスト入力     | ユーザーの名前                             |
| - メールアドレス     | テキスト入力     | ユーザーのメールアドレス                   |
| - 削除フラグ         | チェックボックス | ユーザーの削除状態                         |
| 保存ボタン           | ボタン           | クリックでユーザー情報を保存               |
| キャンセルボタン     | ボタン           | クリックで変更を破棄して前の画面に戻る     |

#### バリデーションルールとエラーメッセージ

| 項目           | ルール                        | エラーメッセージ                                                                                          |
| -------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| ユーザーID     | 必須、英数字、最大20文字      | "ユーザーIDは必須です"<br>"英数字のみ使用できます"<br>"20文字以内で入力してください"                      |
| ユーザー名     | 必須、最大50文字              | "ユーザー名は必須です"<br>"50文字以内で入力してください"                                                  |
| メールアドレス | 必須、メール形式、最大100文字 | "メールアドレスは必須です"<br>"有効なメールアドレスを入力してください"<br>"100文字以内で入力してください" |

#### イベントと処理フロー

1. **画面初期表示**

   - 編集モード: URLのユーザーIDからユーザー情報をAPIから取得し、フォームに表示
   - 新規登録モード: 空のフォームを表示

2. **入力変更時**

   - バリデーションを実行
   - エラーがあれば表示

3. **保存ボタンクリック**

   - フォーム全体のバリデーション実行
   - エラーがなければAPIを呼び出してユーザーを保存
     - 新規登録: POST /users/{userId}
     - 編集: PUT /users/{userId}
   - 成功時: 詳細画面に遷移（新規登録時）または前の画面に戻る（編集時）
   - 失敗時: エラーメッセージを表示

4. **キャンセルボタンクリック**
   - 変更を破棄して前の画面に戻る

## コンポーネント設計

### 共通コンポーネント

#### 1. AppHeader.vue

- **機能概要**: アプリケーションのヘッダーを表示
- **構成要素**: タイトル、ナビゲーションリンク
- **プロパティ**:
  - `title`: String (ヘッダータイトル)

#### 2. ConfirmDialog.vue

- **機能概要**: 確認ダイアログを表示
- **構成要素**: タイトル、メッセージ、確認ボタン、キャンセルボタン
- **プロパティ**:
  - `title`: String (ダイアログタイトル)
  - `message`: String (確認メッセージ)
  - `isOpen`: Boolean (ダイアログの表示状態)
- **イベント**:
  - `confirm`: 確認ボタンクリック時に発火
  - `cancel`: キャンセルボタンクリック時に発火
  - `update:isOpen`: ダイアログの表示状態変更時に発火

#### 3. ErrorMessage.vue

- **機能概要**: エラーメッセージを表示
- **構成要素**: エラーアイコン、エラーテキスト
- **プロパティ**:
  - `message`: String (エラーメッセージ)

#### 4. LoadingSpinner.vue

- **機能概要**: ローディング中の表示
- **構成要素**: スピナーアニメーション
- **プロパティ**:
  - `isVisible`: Boolean (表示状態)

### ユーザー関連コンポーネント

#### 1. UserList.vue (ページコンポーネント)

- **機能概要**: ユーザー一覧の表示と検索
- **構成要素**: 検索ボックス、ユーザーテーブル、新規作成ボタン
- **使用コンポーネント**:
  - AppHeader
  - UserSearchBox
  - UserTable
  - LoadingSpinner
  - ErrorMessage

#### 2. UserSearchBox.vue

- **機能概要**: ユーザー検索用の入力ボックス
- **構成要素**: テキスト入力、検索ボタン
- **プロパティ**:
  - `value`: String (検索キーワード)
- **イベント**:
  - `input`: 入力値変更時に発火
  - `search`: 検索実行時に発火

#### 3. UserTable.vue

- **機能概要**: ユーザー一覧をテーブルで表示
- **構成要素**: テーブルヘッダー、テーブル行、ページネーション
- **プロパティ**:
  - `users`: Array (ユーザーリスト)
  - `loading`: Boolean (ロード状態)
  - `total`: Number (総ユーザー数)
  - `page`: Number (現在のページ)
  - `perPage`: Number (1ページあたりの表示件数)
- **イベント**:
  - `view`: ユーザー詳細表示時に発火
  - `update:page`: ページ変更時に発火

#### 4. UserDetail.vue (ページコンポーネント)

- **機能概要**: ユーザー詳細情報の表示
- **構成要素**: ユーザー情報表示、編集ボタン、削除ボタン
- **使用コンポーネント**:
  - AppHeader
  - ConfirmDialog
  - LoadingSpinner
  - ErrorMessage

#### 5. UserForm.vue (ページコンポーネント)

- **機能概要**: ユーザー情報の登録/編集フォーム
- **構成要素**: 入力フォーム、バリデーション、送信ボタン
- **使用コンポーネント**:
  - AppHeader
  - ErrorMessage
  - LoadingSpinner
- **プロパティ**:
  - `userId`: String (編集時のユーザーID)
  - `isEditMode`: Boolean (編集モードか否か)

## ワイヤーフレーム図

### 1. ユーザー一覧画面

```
+-------------------------------------------+
| AppHeader                                 |
+-------------------------------------------+
| ユーザー一覧                  [新規作成]  |
+-------------------------------------------+
| 検索: [            ] [検索]              |
+-------------------------------------------+
| [ユーザーテーブル]                       |
| +-------+----------+---------------+-----+|
| | ID    | 名前     | メール        | 操作||
| +-------+----------+---------------+-----+|
| | user1 | 山田太郎 | test1@ex.com  | 詳細||
| | user2 | 鈴木次郎 | test2@ex.com  | 詳細||
| | ...   | ...      | ...           | ... ||
| +-------+----------+---------------+-----+|
|                                           |
| [< 1 2 3 ... >]                          |
+-------------------------------------------+
```

### 2. ユーザー詳細画面

```
+-------------------------------------------+
| AppHeader                                 |
+-------------------------------------------+
| ユーザー詳細       [編集] [削除] [戻る]   |
+-------------------------------------------+
| ユーザーID: user1                         |
| ユーザー名: 山田太郎                      |
| メールアドレス: test1@example.com         |
| 削除フラグ: □                            |
| 作成日時: 2023-01-01T10:00:00Z            |
| 更新日時: 2023-01-10T15:30:00Z            |
+-------------------------------------------+
```

### 3. ユーザー登録/編集画面

```
+-------------------------------------------+
| AppHeader                                 |
+-------------------------------------------+
| ユーザー登録/編集             [戻る]     |
+-------------------------------------------+
| ユーザーID: [            ] *              |
| ユーザー名: [            ] *              |
| メールアドレス: [            ] *          |
| 削除フラグ: □                            |
|                                           |
| [保存]           [キャンセル]             |
+-------------------------------------------+
```

### 4. 削除確認ダイアログ

```
+-------------------------------------------+
| 確認                                      |
+-------------------------------------------+
| ユーザー「山田太郎」を削除してもよろしいですか？|
|                                           |
| [はい]           [いいえ]                 |
+-------------------------------------------+
```

## 状態管理設計

### Piniaストアの設計

#### 1. UserStore

```typescript
// stores/user.ts
import { defineStore } from 'pinia'
import { userApi } from '@/services/userApi'
import type { User, UserInput } from '@/types'

export const useUserStore = defineStore('user', {
  state: () => ({
    users: [] as User[],
    currentUser: null as User | null,
    loading: false,
    error: null as string | null,
    totalUsers: 0,
    currentPage: 1,
    itemsPerPage: 10,
    searchQuery: '',
  }),

  getters: {
    filteredUsers: (state) => {
      if (!state.searchQuery) return state.users

      const query = state.searchQuery.toLowerCase()
      return state.users.filter(
        (user) =>
          user.userName.toLowerCase().includes(query) || user.email.toLowerCase().includes(query),
      )
    },

    paginatedUsers: (state) => {
      const start = (state.currentPage - 1) * state.itemsPerPage
      const end = start + state.itemsPerPage
      return state.filteredUsers.slice(start, end)
    },

    pageCount: (state) => {
      return Math.ceil(state.filteredUsers.length / state.itemsPerPage)
    },
  },

  actions: {
    async fetchUsers() {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.getAll()
        this.users = response.data
        this.totalUsers = response.data.length
      } catch (error) {
        this.error = '利用者情報の取得に失敗しました'
        console.error('Error fetching users:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchUserById(userId: string) {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.getById(userId)
        this.currentUser = response.data
      } catch (error) {
        this.error = '利用者情報の取得に失敗しました'
        console.error(`Error fetching user ${userId}:`, error)
      } finally {
        this.loading = false
      }
    },

    async createUser(userId: string, userData: UserInput) {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.create(userId, userData)
        this.users.push(response.data)
        this.currentUser = response.data
        return response.data
      } catch (error) {
        this.error = '利用者の登録に失敗しました'
        console.error('Error creating user:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateUser(userId: string, userData: UserInput) {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.update(userId, userData)
        const index = this.users.findIndex((u) => u.userId === userId)
        if (index !== -1) {
          this.users[index] = response.data
        }
        this.currentUser = response.data
        return response.data
      } catch (error) {
        this.error = '利用者情報の更新に失敗しました'
        console.error(`Error updating user ${userId}:`, error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteUser(userId: string) {
      this.loading = true
      this.error = null
      try {
        await userApi.delete(userId)
        this.users = this.users.filter((u) => u.userId !== userId)
        if (this.currentUser?.userId === userId) {
          this.currentUser = null
        }
      } catch (error) {
        this.error = '利用者の削除に失敗しました'
        console.error(`Error deleting user ${userId}:`, error)
        throw error
      } finally {
        this.loading = false
      }
    },

    setSearchQuery(query: string) {
      this.searchQuery = query
      this.currentPage = 1 // 検索クエリが変更されたら最初のページに戻る
    },

    setPage(page: number) {
      this.currentPage = page
    },
  },
})
```

#### 2. ErrorStore

```typescript
// stores/error.ts
import { defineStore } from 'pinia'

export const useErrorStore = defineStore('error', {
  state: () => ({
    globalError: null as string | null,
    notificationError: null as string | null,
    notificationSuccess: null as string | null,
    showNotification: false,
  }),

  actions: {
    setGlobalError(error: string | null) {
      this.globalError = error
    },

    setNotificationError(error: string | null) {
      this.notificationError = error
      this.notificationSuccess = null
      this.showNotification = !!error
    },

    setNotificationSuccess(message: string | null) {
      this.notificationSuccess = message
      this.notificationError = null
      this.showNotification = !!message
    },

    clearNotification() {
      this.notificationError = null
      this.notificationSuccess = null
      this.showNotification = false
    },

    clearAllErrors() {
      this.globalError = null
      this.clearNotification()
    },
  },
})
```

## API 通信設計

### Axiosインスタンスの設定

```typescript
// services/apiClient.ts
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
    const { response } = error

    if (response) {
      // サーバーからのレスポンスがある場合
      switch (response.status) {
        case 401:
          // 未認証エラー処理
          break
        case 403:
          // アクセス権限エラー処理
          break
        case 404:
          // 未存在エラー処理
          break
        case 500:
          // サーバーエラー処理
          break
      }
    } else if (error.request) {
      // リクエストは送信されたがレスポンスがない場合
      console.error('No response received:', error.request)
    } else {
      // リクエスト設定中にエラーが発生した場合
      console.error('Error setting up request:', error.message)
    }

    return Promise.reject(error)
  },
)

export default apiClient
```

### APIサービス実装

```typescript
// services/userApi.ts
import apiClient from './apiClient'
import type { User, UserInput } from '@/types'

export const userApi = {
  getAll: () => apiClient.get<User[]>('/users'),

  getById: (userId: string) => apiClient.get<User>(`/users/${userId}`),

  create: (userId: string, user: UserInput) => apiClient.post<User>(`/users/${userId}`, user),

  update: (userId: string, user: UserInput) => apiClient.put<User>(`/users/${userId}`, user),

  delete: (userId: string) => apiClient.delete(`/users/${userId}`),
}
```

## エラーハンドリング設計

### API通信時の例外処理

#### グローバルエラーハンドリング

```typescript
// plugins/errorHandler.ts
import { App } from 'vue'
import { useErrorStore } from '@/stores/error'

export default {
  install: (app: App) => {
    app.config.errorHandler = (error, instance, info) => {
      const errorStore = useErrorStore()
      console.error('Global error:', error)
      console.error('Error info:', info)

      // エラーメッセージを設定
      errorStore.setGlobalError('予期せぬエラーが発生しました。もう一度お試しください。')

      // 必要に応じてエラー監視サービスに送信
      // sendToErrorMonitoringService(error, info)
    }

    // 未処理のPromise例外をキャッチ
    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason)

      const errorStore = useErrorStore()
      errorStore.setNotificationError(
        '通信エラーが発生しました。ネットワーク接続を確認してください。',
      )
    })
  },
}
```

#### HTTPステータスコードに応じた処理

```typescript
// composables/useApiError.ts
import { useErrorStore } from '@/stores/error'
import { AxiosError } from 'axios'

export function useApiError() {
  const errorStore = useErrorStore()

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
        // 認証画面にリダイレクト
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

  const handleValidationErrors = (data: any) => {
    if (data.errors && typeof data.errors === 'object') {
      const messages = Object.values(data.errors).flat()
      if (messages.length > 0) {
        errorStore.setNotificationError(messages.join('\n'))
      } else {
        errorStore.setNotificationError('入力内容に誤りがあります')
      }
    } else {
      errorStore.setNotificationError(data.message || '入力内容に誤りがあります')
    }
  }

  return {
    handleApiError,
  }
}
```

### コンポーネントレベルの例外処理

#### フォームバリデーションエラー

```typescript
// composables/useFormValidation.ts
import { ref, computed } from 'vue'

interface ValidationRule {
  test: (value: any) => boolean
  message: string
}

export function useFormValidation() {
  const errors = ref<Record<string, string[]>>({})
  const touchedFields = ref<Record<string, boolean>>({})

  const validateField = (field: string, value: any, rules: ValidationRule[]) => {
    touchedFields.value[field] = true
    errors.value[field] = []

    for (const rule of rules) {
      if (!rule.test(value)) {
        errors.value[field].push(rule.message)
      }
    }

    return errors.value[field].length === 0
  }

  const touchField = (field: string) => {
    touchedFields.value[field] = true
  }

  const resetValidation = () => {
    errors.value = {}
    touchedFields.value = {}
  }

  const validateForm = (
    form: Record<string, any>,
    validationRules: Record<string, ValidationRule[]>,
  ) => {
    let isValid = true

    for (const [field, rules] of Object.entries(validationRules)) {
      const fieldIsValid = validateField(field, form[field], rules)
      if (!fieldIsValid) isValid = false
    }

    return isValid
  }

  const hasErrors = computed(() => {
    return Object.values(errors.value).some((fieldErrors) => fieldErrors.length > 0)
  })

  const getFieldError = (field: string) => {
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
```

#### バリデーションルールのサンプル

```typescript
// utils/validationRules.ts
export const required = (fieldName: string) => ({
  test: (v: any) => !!v || v === 0,
  message: `${fieldName}は必須です`,
})

export const maxLength = (fieldName: string, max: number) => ({
  test: (v: string) => !v || v.length <= max,
  message: `${fieldName}は${max}文字以内で入力してください`,
})

export const minLength = (fieldName: string, min: number) => ({
  test: (v: string) => !v || v.length >= min,
  message: `${fieldName}は${min}文字以上で入力してください`,
})

export const email = () => ({
  test: (v: string) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  message: '有効なメールアドレスを入力してください',
})

export const alphaNum = (fieldName: string) => ({
  test: (v: string) => !v || /^[a-zA-Z0-9]+$/.test(v),
  message: `${fieldName}は英数字のみ使用できます`,
})
```

#### バリデーションの使用例（ユーザーフォーム）

```typescript
// views/UserForm.vue (compositionロジック部分)
import { ref, reactive } from 'vue'
import { useFormValidation } from '@/composables/useFormValidation'
import { required, maxLength, email, alphaNum } from '@/utils/validationRules'
import { useUserStore } from '@/stores/user'
import { useApiError } from '@/composables/useApiError'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const userStore = useUserStore()
    const router = useRouter()
    const { handleApiError } = useApiError()

    const form = reactive({
      userId: '',
      userName: '',
      email: '',
      deleted: false,
    })

    const isEditMode = ref(false)
    const isSubmitting = ref(false)

    const { validateField, validateForm, getFieldError, touchField } = useFormValidation()

    const validationRules = {
      userId: [required('ユーザーID'), maxLength('ユーザーID', 20), alphaNum('ユーザーID')],
      userName: [required('ユーザー名'), maxLength('ユーザー名', 50)],
      email: [required('メールアドレス'), maxLength('メールアドレス', 100), email()],
    }

    const onSubmit = async () => {
      const isValid = validateForm(form, validationRules)
      if (!isValid) return

      isSubmitting.value = true

      try {
        if (isEditMode.value) {
          await userStore.updateUser(form.userId, {
            userName: form.userName,
            email: form.email,
            deleted: form.deleted,
          })
          router.push(`/users/${form.userId}`)
        } else {
          await userStore.createUser(form.userId, {
            userName: form.userName,
            email: form.email,
            deleted: form.deleted,
          })
          router.push('/users')
        }
      } catch (error) {
        handleApiError(error)
      } finally {
        isSubmitting.value = false
      }
    }

    return {
      form,
      isEditMode,
      isSubmitting,
      validationRules,
      validateField,
      getFieldError,
      touchField,
      onSubmit,
    }
  },
}
```
