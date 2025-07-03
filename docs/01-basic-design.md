# ユーザマスタ管理システム 基本設計書

## システム概要

本システムは、ユーザマスタ情報の検索・登録・更新・削除（CRUD操作）を行うための管理システムです。
Vue.jsを使用したSPAとして構築され、バックエンドAPIと連携してユーザデータを管理します。

主な機能は以下の通りです：

- ユーザ一覧の表示
- ユーザ詳細情報の表示
- 新規ユーザの登録
- 既存ユーザ情報の更新
- ユーザの削除（論理削除）

## 技術スタック

- **フロントエンド**

  - Vue.js 3.x
  - Vue Router 4.x (ルーティング)
  - Pinia 3.x (状態管理)
  - Axios (HTTP通信)
  - Vite (ビルドツール)
  - TypeScript
  - Vue Test Utils + Vitest (テスト)

- **UI コンポーネント**

  - Vuetify 3.x

- **開発ツール**

  - ESLint
  - Prettier

## パッケージ構造

```
/
├── public/              # 静的ファイル
├── src/
│   ├── assets/          # 画像、スタイルなどの静的リソース
│   ├── components/      # 再利用可能なコンポーネント
│   │   ├── common/      # 共通コンポーネント
│   │   └── user/        # ユーザー関連コンポーネント
│   ├── composables/     # 再利用可能なロジック
│   ├── views/           # ページコンポーネント
│   ├── router/          # ルーティング設定
│   ├── stores/          # Pinia ストア
│   │   └── user.ts      # ユーザー関連のストア
│   ├── services/        # APIサービス
│   │   └── api.ts       # APIクライアント
│   ├── types/           # 型定義
│   ├── utils/           # ユーティリティ関数
│   ├── App.vue          # ルートコンポーネント
│   └── main.ts          # エントリーポイント
├── .eslintrc.js         # ESLint設定
├── .prettierrc.js       # Prettier設定
├── tsconfig.json        # TypeScript設定
├── vite.config.ts       # Vite設定
└── package.json         # 依存関係
```

## 画面構成

システムは以下の画面で構成されます：

1. **ユーザー一覧画面**

   - ユーザーの一覧表示
   - 各ユーザーに対する操作ボタン（詳細表示）
   - 新規ユーザー登録ボタン

2. **ユーザー詳細画面**

   - ユーザー情報の詳細表示
   - 編集画面へのリンク
   - 削除ボタン
   - 一覧画面へ戻るボタン

3. **ユーザー登録/編集画面**
   - ユーザー情報入力フォーム
   - 保存/キャンセルボタン
   - バリデーション機能

## データモデル設計

### User型

```typescript
interface User {
  userId: string
  userName: string
  email: string
  deleted: boolean
  createdAt: string
  updatedAt: string
}

interface UserInput {
  userName: string
  email: string
  deleted: boolean
}
```

## 画面遷移図

```mermaid
flowchart LR
    A[ユーザー一覧画面] --> B[ユーザー詳細画面]
    A --> C[ユーザー登録画面]
    B --> D[ユーザー編集画面]
    B --> A
    C --> A
    D --> A
    D --> B
```

## ルーティング設計

| パス                | コンポーネント | 説明                 |
| ------------------- | -------------- | -------------------- |
| /                   | UserList.vue   | ユーザー一覧画面     |
| /users/new          | UserForm.vue   | ユーザー登録画面     |
| /users/:userId      | UserDetail.vue | ユーザー詳細表示画面 |
| /users/:userId/edit | UserForm.vue   | ユーザー編集画面     |

## API 連携概要

APIとの連携は、Axiosを使用して実装します。

### API呼び出し用サービス

```typescript
// services/userApi.ts
import axios from 'axios'
import type { User, UserInput } from '@/types'

const API_BASE = '/api/v1'

export const userApi = {
  getAll: () => axios.get<User[]>(`${API_BASE}/users`),
  getById: (userId: string) => axios.get<User>(`${API_BASE}/users/${userId}`),
  create: (userId: string, user: UserInput) =>
    axios.post<User>(`${API_BASE}/users/${userId}`, user),
  update: (userId: string, user: UserInput) => axios.put<User>(`${API_BASE}/users/${userId}`, user),
  delete: (userId: string) => axios.delete(`${API_BASE}/users/${userId}`),
}
```

## 環境変数管理

- `.env` ファイルを利用し、APIエンドポイントや各種設定値などの環境依存情報を管理します。
  - 例: `VUE_APP_API_DOMAIN=https://api.example.com`
  - 環境変数は `process.env` で参照可能です。

## 非機能要件

1. **パフォーマンス**

   - ページロードは1秒以内を目標とする
   - 一覧表示では、ページネーションを実装し、一度に表示するデータ量を制限する

2. **セキュリティ**

   - 入力データのバリデーションを厳格に行う
   - CSRF対策を実装する
   - XSS対策を実装する

3. **ユーザビリティ**

   - レスポンシブデザインによるマルチデバイス対応
   - エラー時の適切なフィードバック表示
   - 操作の取り消し機能（特に削除操作）

4. **アクセシビリティ**
   - WAI-ARIA準拠のUI
   - キーボードナビゲーション対応

## 実装方針

1. **コンポーネント設計**

   - 再利用可能な小さなコンポーネントを作成
   - Composition APIを活用した関心事の分離

2. **状態管理**

   - Piniaを使用した集中的な状態管理
   - ローカル状態とグローバル状態を適切に分離

3. **エラーハンドリング**

   - グローバルエラーハンドリングの実装
   - API呼び出し時のエラーを適切に処理し、ユーザーに通知

4. **テスト戦略**

   - 単体テスト（コンポーネント、ストア）
   - 結合テスト（コンポーネント間の連携）
   - E2Eテスト（Cypressを使用）

5. **パフォーマンス最適化**
   - コンポーネントの遅延ロード
   - メモ化を活用したレンダリング最適化
