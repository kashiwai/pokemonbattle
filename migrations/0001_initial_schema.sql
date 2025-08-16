-- ポケモンカードバトルアプリの初期データベーススキーマ

-- ユーザーテーブル
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE,
  password_hash TEXT,
  level INTEGER DEFAULT 1,
  wins INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  total_battles INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ポケモンカードマスターデータテーブル
CREATE TABLE IF NOT EXISTS pokemon_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  card_id TEXT UNIQUE NOT NULL, -- ポケモンカードの公式ID（例：SV1-001）
  name TEXT NOT NULL,
  card_type TEXT NOT NULL, -- 'pokemon', 'energy', 'trainer'
  rarity TEXT, -- 'common', 'uncommon', 'rare', 'super_rare', 'ultra_rare'
  pokemon_type TEXT, -- 'fire', 'water', 'grass', 'electric', etc.
  hp INTEGER,
  attack_1_name TEXT,
  attack_1_damage INTEGER,
  attack_1_cost TEXT, -- エネルギーコスト（JSON形式）
  attack_1_description TEXT,
  attack_2_name TEXT,
  attack_2_damage INTEGER,
  attack_2_cost TEXT,
  attack_2_description TEXT,
  weakness TEXT, -- 弱点タイプ
  resistance TEXT, -- 抵抗力タイプ
  retreat_cost INTEGER, -- 逃げるコスト
  card_text TEXT, -- カード効果テキスト
  image_url TEXT, -- カード画像URL
  set_name TEXT, -- パックシリーズ名
  series TEXT, -- シリーズ（SV、SM等）
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ユーザー所有カードテーブル
CREATE TABLE IF NOT EXISTS user_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  card_id TEXT NOT NULL, -- pokemon_cardsのcard_id
  quantity INTEGER DEFAULT 1,
  scanned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  image_path TEXT, -- スキャンした画像のパス
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (card_id) REFERENCES pokemon_cards(card_id)
);

-- デッキテーブル
CREATE TABLE IF NOT EXISTS decks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  is_active BOOLEAN DEFAULT FALSE, -- 現在使用中のデッキ
  total_cards INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- デッキカードテーブル
CREATE TABLE IF NOT EXISTS deck_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  deck_id INTEGER NOT NULL,
  card_id TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  FOREIGN KEY (deck_id) REFERENCES decks(id),
  FOREIGN KEY (card_id) REFERENCES pokemon_cards(card_id)
);

-- バトル履歴テーブル
CREATE TABLE IF NOT EXISTS battles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  player1_id INTEGER NOT NULL,
  player2_id INTEGER NOT NULL,
  winner_id INTEGER,
  loser_id INTEGER,
  battle_type TEXT DEFAULT 'casual', -- 'casual', 'ranked'
  started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  ended_at DATETIME,
  duration_seconds INTEGER,
  player1_deck_id INTEGER,
  player2_deck_id INTEGER,
  FOREIGN KEY (player1_id) REFERENCES users(id),
  FOREIGN KEY (player2_id) REFERENCES users(id),
  FOREIGN KEY (winner_id) REFERENCES users(id),
  FOREIGN KEY (loser_id) REFERENCES users(id),
  FOREIGN KEY (player1_deck_id) REFERENCES decks(id),
  FOREIGN KEY (player2_deck_id) REFERENCES decks(id)
);

-- ゲーム状態テーブル（リアルタイムバトル用）
CREATE TABLE IF NOT EXISTS game_states (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  battle_id INTEGER NOT NULL,
  current_turn INTEGER DEFAULT 1,
  current_player_id INTEGER NOT NULL,
  game_phase TEXT DEFAULT 'setup', -- 'setup', 'main', 'battle', 'end'
  player1_hp INTEGER DEFAULT 0,
  player2_hp INTEGER DEFAULT 0,
  player1_prize_cards INTEGER DEFAULT 6,
  player2_prize_cards INTEGER DEFAULT 6,
  field_state TEXT, -- JSON形式でフィールド状態を保存
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (battle_id) REFERENCES battles(id),
  FOREIGN KEY (current_player_id) REFERENCES users(id)
);

-- マッチメイキングキューテーブル
CREATE TABLE IF NOT EXISTS matchmaking_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  deck_id INTEGER NOT NULL,
  skill_level INTEGER DEFAULT 1,
  battle_type TEXT DEFAULT 'casual',
  status TEXT DEFAULT 'waiting', -- 'waiting', 'matched', 'cancelled'
  joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  matched_at DATETIME,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (deck_id) REFERENCES decks(id)
);

-- インデックス作成
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_level ON users(level);
CREATE INDEX IF NOT EXISTS idx_pokemon_cards_card_id ON pokemon_cards(card_id);
CREATE INDEX IF NOT EXISTS idx_pokemon_cards_type ON pokemon_cards(card_type);
CREATE INDEX IF NOT EXISTS idx_pokemon_cards_pokemon_type ON pokemon_cards(pokemon_type);
CREATE INDEX IF NOT EXISTS idx_user_cards_user_id ON user_cards(user_id);
CREATE INDEX IF NOT EXISTS idx_user_cards_card_id ON user_cards(card_id);
CREATE INDEX IF NOT EXISTS idx_decks_user_id ON decks(user_id);
CREATE INDEX IF NOT EXISTS idx_deck_cards_deck_id ON deck_cards(deck_id);
CREATE INDEX IF NOT EXISTS idx_battles_player1 ON battles(player1_id);
CREATE INDEX IF NOT EXISTS idx_battles_player2 ON battles(player2_id);
CREATE INDEX IF NOT EXISTS idx_battles_started_at ON battles(started_at);
CREATE INDEX IF NOT EXISTS idx_game_states_battle_id ON game_states(battle_id);
CREATE INDEX IF NOT EXISTS idx_matchmaking_status ON matchmaking_queue(status);
CREATE INDEX IF NOT EXISTS idx_matchmaking_skill ON matchmaking_queue(skill_level);