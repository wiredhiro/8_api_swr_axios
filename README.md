# SWR API Fetch Example

SWR と Axios を使用した API データ取得のサンプルアプリケーションです。

## 概要

JSONPlaceholder の API からユーザー一覧を取得し、画面に表示します。

## 技術スタック

- React + TypeScript
- SWR（データフェッチング）
- Axios（HTTP クライアント）

## ファイル構成

```
src/
├── App.tsx          # メインコンポーネント
├── UserList.tsx     # ユーザー一覧表示コンポーネント
└── UserService.ts   # API通信ロジック
```

## SWR について

SWR は「stale-while-revalidate」の略で、以下の特徴があります。

- キャッシュからデータを返しつつ、バックグラウンドで再検証
- 自動的な再フェッチ（フォーカス時、ネットワーク復帰時など）
- ローディング・エラー状態の簡潔なハンドリング

## セットアップ

```bash
npm install
npm start
```

## 使用 API

- https://jsonplaceholder.typicode.com/users
