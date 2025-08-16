// ポケモンカードバトルアプリ - メインJavaScript

class PokemonCardBattleApp {
  constructor() {
    this.currentUser = 'trainer_ash'; // デモ用ユーザー
    this.camera = null;
    this.stream = null;
    this.init();
  }

  async init() {
    console.log('🎮 ポケモンカードバトルアプリ起動中...');
    
    // イベントリスナーの設定
    this.setupEventListeners();
    
    // ユーザーデータの読み込み
    await this.loadUserData();
    
    // PWAインストールプロンプト
    this.setupPWAInstall();
    
    console.log('✅ アプリ初期化完了！');
  }

  setupEventListeners() {
    // カードスキャンボタン
    document.getElementById('scan-card-btn')?.addEventListener('click', () => {
      this.openCamera();
    });

    // マイカードボタン
    document.getElementById('my-cards-btn')?.addEventListener('click', () => {
      this.showMyCards();
    });

    // デッキ構築ボタン
    document.getElementById('deck-builder-btn')?.addEventListener('click', () => {
      this.showDeckBuilder();
    });

    // オンライン対戦ボタン
    document.getElementById('battle-btn')?.addEventListener('click', () => {
      this.startOnlineBattle();
    });

    // カメラモーダル関連
    document.getElementById('close-camera')?.addEventListener('click', () => {
      this.closeCamera();
    });
    
    document.getElementById('close-camera-btn')?.addEventListener('click', () => {
      this.closeCamera();
    });

    document.getElementById('capture-btn')?.addEventListener('click', () => {
      this.captureCard();
    });

    // タッチフィードバック
    document.querySelectorAll('button').forEach(button => {
      button.addEventListener('touchstart', () => {
        button.classList.add('btn-active');
      });
      
      button.addEventListener('touchend', () => {
        setTimeout(() => button.classList.remove('btn-active'), 150);
      });
    });
  }

  async loadUserData() {
    try {
      console.log('📊 ユーザーデータ読み込み中...');
      
      // ユーザー情報取得
      const userResponse = await axios.get(`/api/user/${this.currentUser}`);
      const user = userResponse.data;
      
      // UI更新
      document.getElementById('username').textContent = user.username;
      document.getElementById('user-level').textContent = user.level;
      document.getElementById('wins').textContent = user.wins;
      document.getElementById('losses').textContent = user.losses;

      // 所有カード数取得
      const cardsResponse = await axios.get(`/api/user/${this.currentUser}/cards`);
      const cards = cardsResponse.data;
      document.getElementById('total-cards').textContent = cards.length;

      // デッキ数取得
      const decksResponse = await axios.get(`/api/user/${this.currentUser}/decks`);
      const decks = decksResponse.data;
      document.getElementById('deck-count').textContent = decks.length;

      // ランク計算（簡単な実装）
      const winRate = user.total_battles > 0 ? (user.wins / user.total_battles * 100).toFixed(0) : 0;
      let rank = 'ブロンズ';
      if (winRate >= 80) rank = 'マスター';
      else if (winRate >= 60) rank = 'プラチナ';
      else if (winRate >= 40) rank = 'ゴールド';
      else if (winRate >= 20) rank = 'シルバー';
      
      document.getElementById('battle-rank').textContent = rank;

      console.log('✅ ユーザーデータ読み込み完了');
      
    } catch (error) {
      console.error('❌ ユーザーデータ読み込みエラー:', error);
      this.showNotification('ユーザーデータの読み込みに失敗しました', 'error');
    }
  }

  async openCamera() {
    try {
      console.log('📷 カメラ起動中...');
      
      // カメラアクセス許可を要求
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'environment', // 背面カメラを優先
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      const video = document.getElementById('camera-preview');
      video.srcObject = this.stream;

      // モーダル表示
      document.getElementById('camera-modal').classList.remove('hidden');
      
      this.showNotification('カードをフレームに合わせて撮影してください', 'info');
      console.log('✅ カメラ起動完了');
      
    } catch (error) {
      console.error('❌ カメラアクセスエラー:', error);
      this.showNotification('カメラにアクセスできません。ブラウザの設定を確認してください。', 'error');
    }
  }

  closeCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    
    document.getElementById('camera-modal').classList.add('hidden');
    console.log('📷 カメラ終了');
  }

  async captureCard() {
    try {
      console.log('📸 カード撮影中...');
      
      const video = document.getElementById('camera-preview');
      const canvas = document.getElementById('capture-canvas');
      const ctx = canvas.getContext('2d');

      // キャンバスサイズをビデオに合わせる
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // ビデオフレームをキャンバスに描画
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // 画像をBlob形式で取得
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.8));
      
      // カメラを閉じる
      this.closeCamera();
      
      // カード認識処理
      await this.recognizeCard(blob);
      
    } catch (error) {
      console.error('❌ カード撮影エラー:', error);
      this.showNotification('カードの撮影に失敗しました', 'error');
    }
  }

  async recognizeCard(imageBlob) {
    try {
      console.log('🔍 カード認識処理中...');
      this.showNotification('カードを認識中...', 'info');
      
      // 簡単なデモ実装 - ランダムにカードを選択
      // 実際の実装では画像認識AIを使用
      const demoCards = ['SV1-001', 'SV1-002', 'SV1-003', 'SV1-004', 'SV1-005'];
      const randomCard = demoCards[Math.floor(Math.random() * demoCards.length)];
      
      // カード追加API呼び出し
      const response = await axios.post(`/api/user/${this.currentUser}/cards`, {
        card_id: randomCard,
        quantity: 1
      });

      if (response.data.success) {
        this.showNotification('新しいカードが追加されました！', 'success');
        
        // カード情報を取得して表示
        const cardResponse = await axios.get(`/api/cards?search=${randomCard}`);
        const card = cardResponse.data[0];
        
        if (card) {
          this.showCardAddedModal(card);
        }
        
        // ユーザーデータを再読み込み
        await this.loadUserData();
        
      } else {
        throw new Error('カード追加に失敗');
      }
      
    } catch (error) {
      console.error('❌ カード認識エラー:', error);
      this.showNotification('カードの認識に失敗しました', 'error');
    }
  }

  showCardAddedModal(card) {
    // 簡単なモーダル表示
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="bg-white rounded-xl p-6 max-w-sm mx-4 text-center">
        <div class="mb-4">
          <i class="fas fa-check-circle text-green-500 text-4xl"></i>
        </div>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">カード追加完了！</h3>
        <p class="text-lg font-medium text-gray-800 mb-1">${card.name}</p>
        <p class="text-sm text-gray-600 mb-4">${card.card_type} - ${card.rarity}</p>
        <button onclick="this.parentElement.parentElement.remove()" 
                class="bg-pokemon-blue text-white px-6 py-2 rounded-lg">
          OK
        </button>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // 3秒後に自動で閉じる
    setTimeout(() => {
      if (modal.parentElement) {
        modal.remove();
      }
    }, 3000);
  }

  async showMyCards() {
    try {
      console.log('📋 マイカード表示中...');
      this.showNotification('所有カードを読み込み中...', 'info');
      
      const response = await axios.get(`/api/user/${this.currentUser}/cards`);
      const cards = response.data;
      
      if (cards.length === 0) {
        this.showNotification('まだカードを持っていません。カードをスキャンして追加しましょう！', 'info');
        return;
      }
      
      // カード一覧モーダルを作成
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
      
      let cardsHtml = cards.map(card => {
        const typeClass = card.pokemon_type ? `type-${card.pokemon_type}` : 'type-normal';
        return `
          <div class="bg-white rounded-lg p-4 shadow-lg pokemon-card">
            <div class="${typeClass} text-white rounded-lg p-3 mb-2">
              <h4 class="font-semibold">${card.name}</h4>
              <p class="text-sm opacity-90">${card.card_type}</p>
            </div>
            <div class="text-gray-600 text-center">
              <p class="text-sm">所有数: <span class="font-semibold">${card.quantity}</span>枚</p>
            </div>
          </div>
        `;
      }).join('');
      
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-4xl w-full max-h-screen overflow-y-auto">
          <div class="p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-2xl font-bold text-gray-900">マイカード (${cards.length}枚)</h3>
              <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                      class="text-gray-400 hover:text-gray-600 text-2xl">
                <i class="fas fa-times"></i>
              </button>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              ${cardsHtml}
            </div>
          </div>
        </div>
      `;
      
      document.body.appendChild(modal);
      
    } catch (error) {
      console.error('❌ マイカード表示エラー:', error);
      this.showNotification('カード一覧の読み込みに失敗しました', 'error');
    }
  }

  showDeckBuilder() {
    this.showNotification('デッキ構築機能は開発中です', 'info');
    console.log('🔧 デッキ構築（開発中）');
  }

  startOnlineBattle() {
    this.showNotification('オンライン対戦機能は開発中です', 'info');
    console.log('⚔️ オンライン対戦（開発中）');
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    
    let bgColor = 'bg-blue-500';
    let icon = 'info-circle';
    
    if (type === 'success') {
      bgColor = 'bg-green-500';
      icon = 'check-circle';
    } else if (type === 'error') {
      bgColor = 'bg-red-500';
      icon = 'exclamation-circle';
    } else if (type === 'warning') {
      bgColor = 'bg-yellow-500';
      icon = 'exclamation-triangle';
    }
    
    notification.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-transform duration-300 translate-x-full`;
    notification.innerHTML = `
      <div class="flex items-center">
        <i class="fas fa-${icon} mr-2"></i>
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // アニメーション
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);
    
    // 自動削除
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => {
        if (notification.parentElement) {
          notification.remove();
        }
      }, 300);
    }, 3000);
  }

  setupPWAInstall() {
    let deferredPrompt;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      
      // インストールボタンを表示
      const installButton = document.createElement('button');
      installButton.className = 'fixed bottom-4 right-4 bg-pokemon-yellow text-pokemon-blue px-4 py-2 rounded-lg shadow-lg font-semibold z-40';
      installButton.innerHTML = '<i class="fas fa-download mr-2"></i>アプリをインストール';
      installButton.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          const choiceResult = await deferredPrompt.userChoice;
          if (choiceResult.outcome === 'accepted') {
            console.log('✅ PWAがインストールされました');
            installButton.remove();
          }
          deferredPrompt = null;
        }
      });
      
      document.body.appendChild(installButton);
    });

    window.addEventListener('appinstalled', (evt) => {
      console.log('✅ PWAがインストールされました');
      this.showNotification('アプリがホーム画面に追加されました！', 'success');
    });
  }
}

// アプリ初期化
document.addEventListener('DOMContentLoaded', () => {
  window.pokemonApp = new PokemonCardBattleApp();
});

// デバッグ用のグローバル関数
window.debugApp = {
  addRandomCard: async () => {
    const demoCards = ['SV1-001', 'SV1-002', 'SV1-003', 'SV1-004', 'SV1-005'];
    const randomCard = demoCards[Math.floor(Math.random() * demoCards.length)];
    
    try {
      await axios.post(`/api/user/trainer_ash/cards`, {
        card_id: randomCard,
        quantity: 1
      });
      console.log('✅ デバッグ: ランダムカード追加完了');
      window.pokemonApp.showNotification('デバッグ: カードを追加しました', 'success');
      window.pokemonApp.loadUserData();
    } catch (error) {
      console.error('❌ デバッグ: カード追加エラー', error);
    }
  },
  
  resetUser: async () => {
    console.log('🔄 デバッグ: ユーザーデータリセット（開発中）');
  }
};

console.log('🚀 Pokemon Card Battle App loaded! デバッグ用: window.debugApp.addRandomCard()');