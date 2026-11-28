#!/usr/bin/env bash
# Deploy the latest code (or apply .env.production changes). Run as root on the server:
#   bash /srv/toolmint/scripts/server-update.sh
set -euo pipefail
APP_DIR="/srv/toolmint"
BRANCH="${BRANCH:-$(git -C "$APP_DIR" rev-parse --abbrev-ref HEAD)}"

cd "$APP_DIR"
git fetch origin "$BRANCH"
git reset --hard "origin/$BRANCH"
npm ci --no-audit --no-fund
npm run build
pm2 restart toolmint
pm2 save
sleep 5
code="$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3001/)"
echo "Website responded with HTTP $code (200 = OK)."
# Tell Bing / ChatGPT search / Copilot about new and changed pages.
node scripts/indexnow.mjs || echo "IndexNow ping failed (not critical)."
