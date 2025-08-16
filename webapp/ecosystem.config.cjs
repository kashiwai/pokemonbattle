// PM2設定ファイル (CommonJS version)
module.exports = {
  apps: [
    {
      name: 'pokemon-card-battle',
      script: 'npx',
      args: 'wrangler pages dev dist --ip 0.0.0.0 --port 3000',
      env: {
        NODE_ENV: 'development',
        PORT: 3000
      },
      watch: false, // PM2のファイル監視を無効化（Wranglerがホットリロード対応）
      instances: 1, // 開発環境では単一インスタンス
      exec_mode: 'fork'
    }
  ]
}