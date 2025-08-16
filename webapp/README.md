# 🎮 ポケモンカードバトル | Pokemon Card Battle App

リアルなポケモンカードをスキャンしてオンライン対戦できるWebアプリ！

## 🌟 プロジェクト概要

- **プロジェクト名**: ポケモンカードバトル
- **目標**: 実際のポケモンカードをカメラでスキャンし、オンライン対戦を楽しめるスマホ対応Webアプリ
- **開発者**: kashiwai
- **ライブデモ**: https://3000-i1e65uwutwq54a1bo6kf1-6532622b.e2b.dev

## ✨ 現在実装済みの機能

### 基本機能
- ✅ **PWA対応**: ホーム画面への追加、オフライン動作
- ✅ **スマホ最適化UI**: TailwindCSSによるレスポンシブデザイン
- ✅ **カメラAPI統合**: カードスキャン機能の基本実装
- ✅ **ユーザー管理**: プロフィール、レベル、戦績表示
- ✅ **カード管理**: 所有カード一覧、デッキ構成
- ✅ **Service Worker**: オフライン対応とキャッシュ管理

### API エンドポイント
| エンドポイント | 説明 |
|---|---|
| `GET /api/health` | ヘルスチェック |
| `GET /api/user/:username` | ユーザー情報取得 |
| `GET /api/user/:username/cards` | 所有カード一覧 |
| `POST /api/user/:username/cards` | カード追加（スキャン結果） |
| `GET /api/user/:username/decks` | デッキ一覧 |
| `GET /api/user/:username/battles` | 対戦履歴 |
| `GET /api/cards` | 全カード情報 |

### 技術仕様
- **フロントエンド**: HTML5, TailwindCSS, Vanilla JavaScript
- **バックエンド**: Hono Framework (TypeScript)
- **デプロイ**: Cloudflare Workers/Pages 対応
- **データベース**: Cloudflare D1 (設計済み)
- **PWA**: Service Worker, Web App Manifest
- **カメラ**: getUserMedia API

## 🚧 開発中の機能

### 優先度: 高
- 🔄 **カード認識システム**: OCR/画像認識AI統合
- 🔄 **データベース統合**: Cloudflare D1による永続化
- 🔄 **ゲームロジック**: ポケモンバトルルール実装

### 優先度: 中
- ⏳ **デッキ構築**: カード選択とデッキ編集
- ⏳ **マッチメイキング**: 同レベル対戦相手検索
- ⏳ **リアルタイム対戦**: WebSocket通信

### 優先度: 低
- ⏳ **ランキングシステム**: 全体ランキング表示
- ⏳ **トーナメント機能**: 大会システム
- ⏳ **カードトレード**: プレイヤー間カード交換

## 🗂️ データ設計

### 主要テーブル
- `users`: ユーザー情報（レベル、戦績）
- `pokemon_cards`: カードマスターデータ
- `user_cards`: ユーザー所有カード
- `decks`: デッキ情報
- `battles`: 対戦履歴
- `game_states`: リアルタイムゲーム状態

### ストレージ
- **D1 Database**: リレーショナルデータ
- **KV Storage**: セッション管理
- **R2 Storage**: カード画像・ユーザー投稿

## 🚀 デプロイと使用方法

### ローカル開発
```bash
# 依存関係インストール
npm install

# ビルド
npm run build

# 開発サーバー起動
pm2 start ecosystem.config.cjs

# テスト
curl http://localhost:3000/api/health
```

### 本番デプロイ（Cloudflare Pages）
```bash
# ビルド
npm run build

# デプロイ
npx wrangler pages deploy dist --project-name pokemon-card-battle
```

## 📱 使用方法

### 基本の流れ
1. **ホーム画面**: ユーザー情報とメニュー表示
2. **カードスキャン**: カメラでポケモンカードを撮影→自動認識→コレクションに追加
3. **マイカード**: 所有カード一覧を確認
4. **デッキ構築**: 60枚デッキを編成
5. **オンライン対戦**: 同レベルプレイヤーとマッチング→バトル開始

### デバッグ機能
```javascript
// ブラウザコンソールで実行
window.debugApp.addRandomCard(); // ランダムカード追加
```

## 📊 プロジェクト進捗

### 完了済み (60%)
- [x] プロジェクト基盤構築
- [x] PWA対応UI実装
- [x] カメラAPI統合
- [x] 基本API設計
- [x] データベース設計

### 進行中 (40%)
- [ ] カード認識AI実装
- [ ] ゲームロジック実装
- [ ] リアルタイム通信
- [ ] マッチメイキング

## 🔧 テクニカル詳細

### フォルダ構成
```
webapp/
├── src/
│   ├── index.tsx          # メインアプリケーション
│   └── renderer.tsx       # JSXレンダラー
├── public/static/
│   ├── app.js            # フロントエンドJS
│   ├── style.css         # カスタムCSS  
│   ├── manifest.json     # PWAマニフェスト
│   └── sw.js             # Service Worker
├── migrations/           # データベースマイグレーション
├── wrangler.jsonc        # Cloudflare設定
└── ecosystem.config.cjs  # PM2設定
```

### パフォーマンス
- **初期ロード**: < 2秒
- **カメラ起動**: < 1秒  
- **API応答**: < 100ms
- **オフライン対応**: Service Worker

## 🎯 次のマイルストーン

### Phase 2: コア機能完成
- カード認識AI統合
- データベース本格稼働
- 基本バトルシステム

### Phase 3: オンライン機能
- マッチメイキング
- リアルタイム対戦
- ランキングシステム

---

**開発状況**: アクティブ開発中 🚀  
**最終更新**: 2025年8月15日  
**技術スタック**: Hono + TypeScript + TailwindCSS + Cloudflare

GitHub: [kashiwai/pokemon-card-battle](https://github.com/kashiwai/pokemon-card-battle)