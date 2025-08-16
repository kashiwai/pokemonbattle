import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { renderer } from './renderer'

// 型定義
type Bindings = {
  DB: D1Database
  KV: KVNamespace
  R2: R2Bucket
}

const app = new Hono<{ Bindings: Bindings }>()

// CORSとstatic files設定
app.use('/api/*', cors())
app.use('/static/*', serveStatic({ root: './public' }))
app.use(renderer)

// メイン画面
app.get('/', (c) => {
  return c.render(
    <div class="container mx-auto px-4 py-6">
      {/* Header */}
      <header class="text-center mb-8">
        <h1 class="text-4xl font-bold mb-2 text-pokemon-yellow">
          <i class="fas fa-bolt mr-2"></i>
          ポケモンカードバトル
        </h1>
        <p class="text-lg opacity-90">
          リアルなポケモンカードをスキャンしてオンライン対戦！
        </p>
      </header>

      {/* User Status */}
      <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center">
            <div class="w-16 h-16 bg-pokemon-yellow rounded-full flex items-center justify-center mr-4">
              <i class="fas fa-user text-pokemon-blue text-2xl"></i>
            </div>
            <div>
              <h2 class="text-xl font-semibold" id="username">ゲスト</h2>
              <p class="opacity-75">レベル <span id="user-level">1</span></p>
            </div>
          </div>
          <div class="text-right">
            <div class="text-sm opacity-75">戦績</div>
            <div class="text-lg font-semibold">
              <span id="wins" class="text-green-400">0</span>勝 
              <span id="losses" class="text-red-400">0</span>敗
            </div>
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <div class="grid grid-cols-2 gap-4 mb-6">
        {/* Card Scanner */}
        <button 
          id="scan-card-btn"
          class="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 p-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          <div class="text-center">
            <i class="fas fa-camera text-3xl mb-3"></i>
            <h3 class="font-semibold text-lg mb-2">カードスキャン</h3>
            <p class="text-sm opacity-75">新しいカードを追加</p>
          </div>
        </button>

        {/* My Cards */}
        <button 
          id="my-cards-btn"
          class="bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 p-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          <div class="text-center">
            <i class="fas fa-layer-group text-3xl mb-3"></i>
            <h3 class="font-semibold text-lg mb-2">マイカード</h3>
            <p class="text-sm opacity-75">所有カード確認</p>
          </div>
        </button>

        {/* Deck Builder */}
        <button 
          id="deck-builder-btn"
          class="bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 p-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          <div class="text-center">
            <i class="fas fa-hammer text-3xl mb-3"></i>
            <h3 class="font-semibold text-lg mb-2">デッキ構築</h3>
            <p class="text-sm opacity-75">デッキを編集</p>
          </div>
        </button>

        {/* Online Battle */}
        <button 
          id="battle-btn"
          class="bg-gradient-to-br from-pokemon-red to-red-600 hover:from-red-600 hover:to-red-700 p-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          <div class="text-center">
            <i class="fas fa-sword-crossed text-3xl mb-3"></i>
            <h3 class="font-semibold text-lg mb-2">オンライン対戦</h3>
            <p class="text-sm opacity-75">対戦相手を探す</p>
          </div>
        </button>
      </div>

      {/* Quick Stats */}
      <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6">
        <h3 class="text-xl font-semibold mb-4 flex items-center">
          <i class="fas fa-chart-bar mr-2"></i>
          クイックステータス
        </h3>
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <div class="text-2xl font-bold text-pokemon-yellow" id="total-cards">0</div>
            <div class="text-sm opacity-75">所有カード数</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-pokemon-yellow" id="deck-count">0</div>
            <div class="text-sm opacity-75">構築済みデッキ</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-pokemon-yellow" id="battle-rank">-</div>
            <div class="text-sm opacity-75">対戦ランク</div>
          </div>
        </div>
      </div>

      {/* Camera Modal */}
      <div id="camera-modal" class="fixed inset-0 bg-black bg-opacity-50 hidden z-50">
        <div class="flex items-center justify-center min-h-screen p-4">
          <div class="bg-white rounded-xl max-w-sm w-full">
            <div class="p-6">
              <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-semibold text-gray-900">カードをスキャン</h3>
                <button id="close-camera" class="text-gray-400 hover:text-gray-600">
                  <i class="fas fa-times"></i>
                </button>
              </div>
              <div class="mb-4">
                <video id="camera-preview" class="w-full rounded-lg" autoplay playsinline></video>
                <canvas id="capture-canvas" class="hidden"></canvas>
              </div>
              <div class="flex space-x-2">
                <button id="capture-btn" class="flex-1 bg-pokemon-blue text-white py-2 px-4 rounded-lg">
                  撮影
                </button>
                <button id="close-camera-btn" class="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg">
                  キャンセル
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    { title: 'ポケモンカードバトル | ホーム' }
  )
})

// API Routes

// ユーザー情報取得API（デモデータ）
app.get('/api/user/:username', async (c) => {
  const username = c.req.param('username')
  
  // デモデータ（実際の実装ではD1データベースを使用）
  const demoUsers = {
    'trainer_ash': { id: 1, username: 'trainer_ash', level: 15, wins: 25, losses: 10, total_battles: 35, created_at: '2024-01-01' }
  }
  
  const user = demoUsers[username]
  if (!user) {
    return c.json({ error: 'User not found' }, 404)
  }
  
  return c.json(user)
})

// 新規ユーザー作成API（デモ版）
app.post('/api/user', async (c) => {
  const { username, email } = await c.req.json()
  
  // デモ版では常に成功を返す
  return c.json({ id: Date.now(), username, email })
})

// ユーザーの所有カード取得API（デモデータ）
app.get('/api/user/:username/cards', async (c) => {
  const username = c.req.param('username')
  
  // デモデータ
  const demoCards = [
    { card_id: 'SV1-001', name: 'ピカチュウ', card_type: 'pokemon', pokemon_type: 'electric', rarity: 'common', quantity: 4 },
    { card_id: 'SV1-002', name: 'フシギダネ', card_type: 'pokemon', pokemon_type: 'grass', rarity: 'common', quantity: 2 },
    { card_id: 'SV1-003', name: 'ヒトカゲ', card_type: 'pokemon', pokemon_type: 'fire', rarity: 'common', quantity: 3 }
  ]
  
  return c.json(demoCards)
})

// カード追加API（デモ版）
app.post('/api/user/:username/cards', async (c) => {
  const username = c.req.param('username')
  const { card_id, quantity = 1 } = await c.req.json()
  
  // デモ版では常に成功を返す
  console.log(`カード追加: ${username} - ${card_id} x${quantity}`)
  return c.json({ success: true, message: 'Card added successfully' })
})

// デッキ一覧取得API（デモデータ）
app.get('/api/user/:username/decks', async (c) => {
  const username = c.req.param('username')
  
  // デモデータ
  const demoDecks = [
    { id: 1, name: 'でんきデッキ', is_active: true, card_count: 60 },
    { id: 2, name: 'ほのおデッキ', is_active: false, card_count: 45 }
  ]
  
  return c.json(demoDecks)
})

// 対戦履歴取得API（デモデータ）
app.get('/api/user/:username/battles', async (c) => {
  const username = c.req.param('username')
  
  // デモデータ
  const demoBattles = [
    { id: 1, player1_name: 'trainer_ash', player2_name: 'trainer_misty', winner_name: 'trainer_ash', started_at: '2024-01-15T10:00:00Z' },
    { id: 2, player1_name: 'trainer_ash', player2_name: 'trainer_gary', winner_name: 'trainer_gary', started_at: '2024-01-14T15:30:00Z' }
  ]
  
  return c.json(demoBattles)
})

// 全ポケモンカード一覧API（デモデータ）
app.get('/api/cards', async (c) => {
  const { type, search } = c.req.query()
  
  // デモデータ
  const demoCards = [
    { card_id: 'SV1-001', name: 'ピカチュウ', card_type: 'pokemon', pokemon_type: 'electric', rarity: 'common', hp: 60 },
    { card_id: 'SV1-002', name: 'フシギダネ', card_type: 'pokemon', pokemon_type: 'grass', rarity: 'common', hp: 70 },
    { card_id: 'SV1-003', name: 'ヒトカゲ', card_type: 'pokemon', pokemon_type: 'fire', rarity: 'common', hp: 60 },
    { card_id: 'SV1-004', name: 'ゼニガメ', card_type: 'pokemon', pokemon_type: 'water', rarity: 'common', hp: 60 },
    { card_id: 'SV1-005', name: 'ライチュウ', card_type: 'pokemon', pokemon_type: 'electric', rarity: 'uncommon', hp: 90 }
  ]
  
  let filteredCards = demoCards
  
  if (type) {
    filteredCards = filteredCards.filter(card => card.card_type === type)
  }
  
  if (search) {
    filteredCards = filteredCards.filter(card => card.name.includes(search) || card.card_id.includes(search))
  }
  
  return c.json(filteredCards)
})

// Health Check
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

export default app
