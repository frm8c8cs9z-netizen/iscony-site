#!/usr/bin/env bash
# サイトをビルドし、本番サーバーの公開ディレクトリへ rsync で送る。
#
# 使い方:
#   DEPLOY_TARGET=ユーザー@ホスト:/var/www/iscony.com/ npm run deploy -- --dry-run   # 送る前の確認
#   DEPLOY_TARGET=ユーザー@ホスト:/var/www/iscony.com/ npm run deploy                # 実行
#
# DEPLOY_TARGET は、リポジトリ直下の .env.deploy に書いておくこともできる(Git では管理しない)。
#   DEPLOY_TARGET=ユーザー@ホスト:/var/www/iscony.com/
#
# 本番では、rsync しかできないデプロイ専用の鍵を使い、サーバー側の authorized_keys で
#   restrict,command="rrsync /var/www/iscony-site" ssh-ed25519 ...
# のように公開ディレクトリへ制限している。この場合の送り先は「ホスト名:」(例: iscony-deploy:)。
set -euo pipefail

cd "$(dirname "$0")/.."

if [ -z "${DEPLOY_TARGET:-}" ] && [ -f .env.deploy ]; then
	# shellcheck disable=SC1091
	source .env.deploy
fi

if [ -z "${DEPLOY_TARGET:-}" ]; then
	echo "DEPLOY_TARGET が未設定です(例: user@host:/var/www/iscony.com/)。" >&2
	exit 1
fi

# 送り先は「/ で終わるディレクトリ」か、rrsync で公開ディレクトリに制限した
# 接続先の「ホスト名:」(パスを空にすると、制限したディレクトリそのものを指す)。
case "$DEPLOY_TARGET" in
	*/ | *:) ;;
	*) echo "DEPLOY_TARGET は / で終わるディレクトリか「ホスト名:」にしてください: $DEPLOY_TARGET" >&2; exit 1 ;;
esac

npm run build

# --delete: サイトから消したファイルをサーバーからも消す。
# .htaccess など、サーバー側だけに置くファイルは消さない。
rsync -avz --delete --exclude='.htaccess' --exclude='.htpasswd*' "$@" dist/ "$DEPLOY_TARGET"
