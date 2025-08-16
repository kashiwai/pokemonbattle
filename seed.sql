-- ポケモンカードバトルアプリのサンプルデータ

-- サンプルユーザーデータ
INSERT OR IGNORE INTO users (username, email, level, wins, losses, total_battles) VALUES
  ('trainer_ash', 'ash@pokemon.com', 15, 25, 10, 35),
  ('trainer_misty', 'misty@pokemon.com', 12, 18, 8, 26),
  ('trainer_brock', 'brock@pokemon.com', 10, 15, 12, 27),
  ('trainer_gary', 'gary@pokemon.com', 18, 30, 5, 35);

-- サンプルポケモンカードマスターデータ
INSERT OR IGNORE INTO pokemon_cards (card_id, name, card_type, rarity, pokemon_type, hp, attack_1_name, attack_1_damage, attack_1_cost, attack_1_description, attack_2_name, attack_2_damage, attack_2_cost, attack_2_description, weakness, resistance, retreat_cost, card_text, set_name, series) VALUES
  -- ピカチュウ
  ('SV1-001', 'ピカチュウ', 'pokemon', 'common', 'electric', 60, 'でんきショック', 10, '["electric"]', '相手のポケモンをマヒにする。', 'かみなり', 50, '["electric", "electric", "colorless"]', '相手のベンチポケモン1匹にも20ダメージ。', 'fighting', NULL, 1, 'みんなに愛されるでんきねずみポケモン', 'スカーレット&バイオレット', 'SV'),
  
  -- フシギダネ
  ('SV1-002', 'フシギダネ', 'pokemon', 'common', 'grass', 70, 'たいあたり', 20, '["grass", "colorless"]', '', 'はっぱカッター', 40, '["grass", "grass", "colorless"]', '', 'fire', 'water', 2, 'たねポケモン', 'スカーレット&バイオレット', 'SV'),
  
  -- ヒトカゲ  
  ('SV1-003', 'ヒトカゲ', 'pokemon', 'common', 'fire', 60, 'ひっかく', 10, '["colorless"]', '', 'かえんほうしゃ', 30, '["fire", "colorless"]', '', 'water', NULL, 1, 'しっぽの炎が元気のバロメーター', 'スカーレット&バイオレット', 'SV'),
  
  -- ゼニガメ
  ('SV1-004', 'ゼニガメ', 'pokemon', 'common', 'water', 60, 'みずでっぽう', 20, '["water"]', '', 'からにこもる', 0, '["water"]', 'このポケモンの次のターン、受けるダメージを20減らす。', 'electric', NULL, 1, 'こうらに隠れて身を守る', 'スカーレット&バイオレット', 'SV'),
  
  -- ライチュウ（進化）
  ('SV1-005', 'ライチュウ', 'pokemon', 'uncommon', 'electric', 90, '10まんボルト', 40, '["electric", "colorless"]', '', 'かみなりパンチ', 80, '["electric", "electric", "colorless"]', '', 'fighting', NULL, 1, 'ピカチュウの進化形', 'スカーレット&バイオレット', 'SV'),
  
  -- エネルギーカード
  ('SV1-E01', 'でんきエネルギー', 'energy', 'common', 'electric', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'でんきタイプのポケモンのワザを使うために必要', 'スカーレット&バイオレット', 'SV'),
  ('SV1-E02', 'みずエネルギー', 'energy', 'common', 'water', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'みずタイプのポケモンのワザを使うために必要', 'スカーレット&バイオレット', 'SV'),
  ('SV1-E03', 'ほのおエネルギー', 'energy', 'common', 'fire', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'ほのおタイプのポケモンのワザを使うために必要', 'スカーレット&バイオレット', 'SV'),
  ('SV1-E04', 'くさエネルギー', 'energy', 'common', 'grass', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'くさタイプのポケモンのワザを使うために必要', 'スカーレット&バイオレット', 'SV'),
  
  -- トレーナーズカード
  ('SV1-T01', 'ポケモンセンターのおねえさん', 'trainer', 'uncommon', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '自分のポケモン1匹のHPを60回復する。', 'スカーレット&バイオレット', 'SV'),
  ('SV1-T02', 'クイックボール', 'trainer', 'uncommon', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '山札から好きなポケモン1枚を手札に加える。', 'スカーレット&バイオレット', 'SV'),
  ('SV1-T03', 'エネルギー回収', 'trainer', 'common', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'トラッシュから基本エネルギーを2枚選び、手札に加える。', 'スカーレット&バイオレット', 'SV');

-- サンプル所有カードデータ
INSERT OR IGNORE INTO user_cards (user_id, card_id, quantity) VALUES
  -- trainer_ashの所有カード
  (1, 'SV1-001', 4), -- ピカチュウ x4
  (1, 'SV1-005', 2), -- ライチュウ x2
  (1, 'SV1-E01', 15), -- でんきエネルギー x15
  (1, 'SV1-T01', 2), -- ポケモンセンターのおねえさん x2
  (1, 'SV1-T02', 4), -- クイックボール x4
  
  -- trainer_mistyの所有カード
  (2, 'SV1-004', 4), -- ゼニガメ x4
  (2, 'SV1-E02', 15), -- みずエネルギー x15
  (2, 'SV1-T01', 3), -- ポケモンセンターのおねえさん x3
  (2, 'SV1-T03', 2), -- エネルギー回収 x2
  
  -- trainer_brockの所有カード
  (3, 'SV1-002', 4), -- フシギダネ x4
  (3, 'SV1-E04', 12), -- くさエネルギー x12
  (3, 'SV1-T02', 3), -- クイックボール x3
  
  -- trainer_garyの所有カード
  (4, 'SV1-003', 3), -- ヒトカゲ x3
  (4, 'SV1-E03', 15), -- ほのおエネルギー x15
  (4, 'SV1-T01', 4), -- ポケモンセンターのおねえさん x4
  (4, 'SV1-T02', 4); -- クイックボール x4

-- サンプルデッキデータ
INSERT OR IGNORE INTO decks (user_id, name, is_active, total_cards) VALUES
  (1, 'でんきデッキ', TRUE, 60),
  (2, 'みずデッキ', TRUE, 60),
  (3, 'くさデッキ', TRUE, 60),
  (4, 'ほのおデッキ', TRUE, 60);

-- サンプルデッキカード構成
INSERT OR IGNORE INTO deck_cards (deck_id, card_id, quantity) VALUES
  -- でんきデッキ（デッキID: 1）
  (1, 'SV1-001', 4), -- ピカチュウ x4
  (1, 'SV1-005', 2), -- ライチュウ x2
  (1, 'SV1-E01', 15), -- でんきエネルギー x15
  (1, 'SV1-T01', 2), -- ポケモンセンターのおねえさん x2
  (1, 'SV1-T02', 4), -- クイックボール x4
  
  -- みずデッキ（デッキID: 2）
  (2, 'SV1-004', 4), -- ゼニガメ x4
  (2, 'SV1-E02', 15), -- みずエネルギー x15
  (2, 'SV1-T01', 3), -- ポケモンセンターのおねえさん x3
  (2, 'SV1-T03', 2), -- エネルギー回収 x2
  
  -- くさデッキ（デッキID: 3）
  (3, 'SV1-002', 4), -- フシギダネ x4
  (3, 'SV1-E04', 12), -- くさエネルギー x12
  (3, 'SV1-T02', 3), -- クイックボール x3
  
  -- ほのおデッキ（デッキID: 4）
  (4, 'SV1-003', 3), -- ヒトカゲ x3
  (4, 'SV1-E03', 15), -- ほのおエネルギー x15
  (4, 'SV1-T01', 4), -- ポケモンセンターのおねえさん x4
  (4, 'SV1-T02', 4); -- クイックボール x4

-- サンプルバトル履歴
INSERT OR IGNORE INTO battles (player1_id, player2_id, winner_id, loser_id, battle_type, ended_at, duration_seconds, player1_deck_id, player2_deck_id) VALUES
  (1, 2, 1, 2, 'casual', datetime('now', '-1 hour'), 1200, 1, 2),
  (3, 4, 4, 3, 'casual', datetime('now', '-2 hours'), 900, 3, 4),
  (1, 3, 1, 3, 'ranked', datetime('now', '-3 hours'), 1800, 1, 3);