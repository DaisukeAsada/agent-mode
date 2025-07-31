# プロジェクト概要

このプロジェクトは Vue 3 + Vite を用いたフロントエンドテンプレートです。

## フォルダ構成

```
/ (プロジェクトルート)
├── .devcontainer/       # Dev Container（開発用コンテナ設定）
├── .github/             # GitHub関連
│   ├── instructions/    # カスタム指示ファイル（設計書、コーディング規約など）
│   └── prompts/         # プロンプトファイル
├── docs/                # ドキュメント一式（コミットメッセージ規約、API設計書など）
├── e2e/                # E2Eテスト（※未実装）
├── public/              # 静的ファイル
├── src/                 # ソースコード
│   ├── assets/          # 画像、スタイルなどの静的リソース
│   ├── components/      # 再利用可能なコンポーネント
│   │   ├── common/      # 共通コンポーネント
│   │   └── user/        # ユーザー関連コンポーネント
│   ├── composables/     # 再利用可能なロジック
│   ├── views/           # ページコンポーネント
│   ├── router/          # ルーティング設定
│   ├── stores/          # Pinia ストア
│   ├── services/        # APIサービス
│   ├── types/           # 型定義
│   ├── utils/           # ユーティリティ関数
│   ├── App.vue          # ルートコンポーネント
│   └── main.ts          # エントリーポイント
├── .eslintrc.js         # ESLint設定
├── .prettierrc.js       # Prettier設定
├── tsconfig.json        # TypeScript設定
├── vite.config.ts       # Vite設定
├── package.json         # 依存関係
└── prompts.md           # ドキュメント作成用プロンプト
```

---

## 開発環境のセットアップ

推奨エディタ: [VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)（Veturは無効化してください）

## TypeScriptでの`.vue`型サポート

TypeScriptは標準で`.vue`ファイルの型情報を扱えないため、型チェックには`tsc`の代わりに`vue-tsc`を利用します。エディタ上でもVolar拡張が必要です。

## Vite 設定のカスタマイズ

詳細は [Vite公式ドキュメント](https://vite.dev/config/) を参照してください。

## プロジェクトセットアップ

```sh
npm install
```

### 開発用サーバーの起動

```sh
npm run dev
```

### 本番ビルド（型チェック・ビルド・最小化）

```sh
npm run build
```

### ユニットテストの実行（[Vitest](https://vitest.dev/)）

```sh
npm run test:unit
```

### E2Eテストの実行（[Playwright](https://playwright.dev)）

※E2Eテストは未実装

```sh
# 初回のみブラウザをインストール
npx playwright install

# CI等でテストする場合は事前にビルド
npm run build

# E2Eテストの実行
npm run test:e2e
# Chromiumのみでテスト
npm run test:e2e -- --project=chromium
# 特定ファイルのみテスト
npm run test:e2e -- tests/example.spec.ts
# デバッグモードでテスト
npm run test:e2e -- --debug
```

### Lint（[ESLint](https://eslint.org/)）

```sh
npm run lint
```
