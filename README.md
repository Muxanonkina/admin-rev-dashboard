# 授業料管理画面 — Admin Rev Dashboard

## 1. プロジェクト概要

このプロジェクトは、ReactとTypeScriptを使用して開発した授業料管理画面のデモアプリケーションです。

主な目的は、JavaScriptではなくTypeScriptを導入することで、どのようなメリットが得られるのかを実際のアプリケーションを通して確認することです。

特に、以下の機能を実装しています。

- Revの選択
- 選択したRevの適用期間の表示
- Revに対応する授業料データの表示
- 無期限のRevが選択されている場合の複写GOボタンの制御
- TypeScriptによるデータ構造と状態管理

※ 現在はデモ用のデータを使用しています。実際のデータベースとの接続や複写処理は実装していません。

## 2. 使用技術

- React
- TypeScript
- Vite
- CSS
- ESLint

## 3. 動作環境

プロジェクトを実行するには、以下の環境が必要です。

- Node.js
- npm
- Git

## 4. インストール方法

### Step 1. プロジェクトをダウンロード

ターミナルを開き、以下のコマンドを実行します。

```bash
git clone https://github.com/Muxanonkina/admin-rev-dashboard.git
```

### Step 2. プロジェクトフォルダに移動

```bash
cd admin-rev-dashboard
```

### Step 3. 必要なパッケージをインストール

```bash
npm install
```

これにより、package.jsonとpackage-lock.jsonに記載されている依存パッケージがインストールされます。

## 5. アプリケーションの起動方法

以下のコマンドを実行します。

```bash
npm run dev
```

ターミナルに表示されたローカルURLをブラウザで開くと、アプリケーションを確認できます。

通常は以下のURLです。

```text
http://localhost:5173/
```

## 6. TypeScriptの型チェック

以下のコマンドでTypeScriptの型チェックを実行できます。

```bash
npx tsc -b
```

型に関する問題がある場合、エラーメッセージが表示されます。

## 7. プロジェクト構成

```text
admin-rev-dashboard/
├── src/
│   ├── components/
│   │   ├── RevisionSelector.tsx
│   │   └── RevisionCopyForm.tsx
│   │
│   ├── pages/
│   │   └── TuitionFeeManagementPage.tsx
│   │
│   ├── types/
│   │   └── revision.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 8. TypeScriptの実装確認

第４問から第６問に関連するコードは、以下のファイルで確認できます。

### 第４問：TypeScriptを導入するメリット

**src/types/revision.ts**
- Revision Interface
- FeeDetail Interface
- RevisionId
- RegularClassId

**src/components/RevisionSelector.tsx**
- RevisionSelectorProps Interface

**src/components/RevisionCopyForm.tsx**
- CopyStatus Union Type
- useStateによる状態管理

### 第５問：会社とお客様へのメリット

**src/pages/TuitionFeeManagementPage.tsx**
- 選択したRevに対応する授業料データの表示
- 型定義されたデータを使用した画面更新

**src/components/RevisionSelector.tsx**
- Rev選択時のイベント処理

### 第６問：複写GOボタンの制御

**src/components/RevisionCopyForm.tsx**
- CopyStatusによる状態管理
- 無期限Revの判定
- 複写GOボタンの有効・無効の切り替え
- 警告メッセージの表示

## 9. 注意事項

このプロジェクトはTypeScriptのメリットを説明するためのデモアプリケーションです。

実際のデータベース接続、料金データの保存、Revの複写処理はまだ実装していません。
