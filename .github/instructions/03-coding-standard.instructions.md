---
applyTo: '**'
---

# ユーザー管理システム フロントエンドコーディング規約

## 命名規約

1. **ファイル名**

   - コンポーネント: PascalCase (例: `UserList.vue`)
   - その他のファイル: kebab-case (例: `user-service.ts`)

2. **コンポーネント名**

   - PascalCase (例: `UserListItem`)

3. **変数・関数名**

   - camelCase (例: `getUserById`)

4. **定数**

   - UPPER_SNAKE_CASE (例: `MAX_USERS_PER_PAGE`)

5. **インターフェース/型**

   - PascalCase with 'I' prefix for interfaces (例: `IUser` or just `User`)

6. **CSS クラス**
   - kebab-case (例: `user-card`)

## 実装ルール

1. **コンポーネント設計**

   - 単一責任の原則に従う
   - Composition APIを使用
   - Props、Emitsを明示的に定義
   - `<script setup>` 構文を使用

2. **状態管理**

   - UIの局所的な状態はコンポーネント内で管理
   - 共有状態はPiniaストアで管理
   - ストア間の依存関係は最小限に

3. **TypeScript**

   - すべての変数、関数、コンポーネントpropsに型付け
   - `any`の使用を避ける
   - 必要に応じてジェネリック型を活用

4. **パフォーマンス**

   - 大きなリストにはv-virtualスクロールを使用
   - 計算量の多い処理はcomputedプロパティでメモ化
   - 不要なレンダリングを避けるためにコンポーネントを適切に分割

5. **アクセシビリティ**

   - 適切なARIA属性の使用
   - キーボードナビゲーションのサポート
   - 色のコントラスト比の確保

6. **テスト**

   - 各コンポーネントに単体テスト
   - 主要なユーザーフローに統合テスト
   - モックを適切に活用してテストを分離

7. **コード品質**

   - ESLintとPrettierによる自動フォーマット
   - コミット前のlintチェック
   - Pull Request前のテスト実行

8. **セキュリティ**

   - ユーザー入力のサニタイズ
   - XSS攻撃の防止
   - CSRF対策

9. **レスポンシブデザイン**

   - Vuetify 3のグリッドシステムを基本として活用
   - ブレークポイントは以下のVuetifyの標準定義を使用
     - xs: 〜600px (スマートフォン)
     - sm: 600px〜960px (タブレット)
     - md: 960px〜1264px (ノートPC)
     - lg: 1264px〜1904px (デスクトップ)
     - xl: 1904px〜 (大画面)
   - コンテナ、行、列のVuetifyグリッドコンポーネント（v-container, v-row, v-col）を使用
   - Vuetifyの動的レスポンシブプロパティ（xs, sm, md, lg, xl修飾子）を活用
   - 画像やコンポーネントに`v-responsive`を使用して比率を維持

10. **コメント**

- コードの意図や複雑な処理には日本語でコメントを記述する
- 関数やクラスにはJSDoc形式で型・引数・戻り値・例外を明記する
- TODOやFIXMEコメントは内容・担当者・日付を明記する
- 不要なコメントやコードはコミット前に削除する
