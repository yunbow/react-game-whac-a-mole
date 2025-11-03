# もぐらたたきゲーム (TypeScript + React + Storybook)

React 18とTypeScriptで構築されたもぐらたたきゲームです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-whac-a-mole/demo/

## 主要機能

### 操作方法
- **ゲームスタートボタン**: ゲーム開始
- **もぐらクリック**: スコア獲得
- **時間切れ**: 自動でゲーム終了

### ゲーム機能
- もぐらをタップしてスコア獲得
- 30秒間のタイムリミット
- ランダムな穴からもぐらが出現
- ゲーム終了時のスコア表示

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                   # 機能別モジュール
│   └── whac-a-mole/            # もぐらたたきゲーム機能
│       ├── components/         # 機能専用コンポーネント
│       │   ├── Mole/           # もぐらコンポーネント
│       │   ├── Hole/           # 穴コンポーネント
│       │   ├── HoleWithMole/   # 穴＋もぐらコンポーネント
│       │   ├── GameBoard/      # ゲームボード
│       │   └── GameInfo/       # ゲーム情報表示
│       ├── WhacAMoleGame/      # 機能ルートコンポーネント
│       ├── useWhacAMole.ts     # ゲーム管理フック
│       └── types.ts            # 機能固有の型定義
├── components/                 # 共通UIコンポーネント
│   ├── Button/                 # 操作ボタン
│   └── Text/                   # テキスト表示
├── stories/                    # Storybook用ストーリー
├── types/                      # 共通型定義
├── utils/                      # ユーティリティ関数
├── Config.ts                   # 設定値
├── App.tsx                     # メインアプリ
└── main.tsx                    # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License