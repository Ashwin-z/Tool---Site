#!/usr/bin/env bash
# Safe automatic deploy for ToolMint. Run by cron on the server every 30 minutes.
# It only does something when GitHub has new commits. If the new code fails to
# install/build or the site doesn't answer afterwards, it rolls back to the
# previous working version automatically.
#
# ONE-TIME SETUP (on the server, as root) - paste this single line:
#   (crontab -l 2>/dev/null | grep -v toolmint-ad; echo '*/30 * * * * cd /srv/toolmint && git fetch -q origin relaunch-invoice-generator && git show FETCH_HEAD:scripts/server-autodeploy.sh > /tmp/toolmint-ad.sh && bash /tmp/toolmint-ad.sh >> /var/log/toolmint-autodeploy.log 2>&1') | crontab - && echo AUTO-DEPLOY ON
# The cron line always runs the newest version of this script straight from GitHub,
# so it needs no execute permission and picks up fixes automatically.
#
# Check what it did:   tail -50 /var/log/toolmint-autodeploy.log
# Turn it off:         crontab -e   (delete the toolmint-autodeploy line)
set -uo pipefail
export PATH="/usr/local/bin:/usr/bin:/bin:$PATH"
APP_DIR="/srv/toolmint"
PM2_NAME="toolmint"
BACKUP="/srv/.toolmint-next-backup"

exec 9>/tmp/toolmint-autodeploy.lock
flock -n 9 || exit 0   # a previous run is still going

cd "$APP_DIR" || exit 1
BRANCH="${BRANCH:-$(git rev-parse --abbrev-ref HEAD)}"
git fetch -q origin "$BRANCH" || { echo "$(date -Is) fetch failed"; exit 1; }
OLD="$(git rev-parse HEAD)"
NEW="$(git rev-parse "origin/$BRANCH")"
[ "$OLD" = "$NEW" ] && exit 0

echo "$(date -Is) deploying $OLD -> $NEW"
rm -rf "$BACKUP" && cp -a .next "$BACKUP"

rollback() {
  echo "$(date -Is) FAILED ($1) - rolling back to $OLD"
  git reset -q --hard "$OLD"
  npm ci --no-audit --no-fund >/dev/null 2>&1
  rm -rf .next && cp -a "$BACKUP" .next
  pm2 restart "$PM2_NAME" >/dev/null
  # Remember the bad commit so we don't retry it every 30 minutes.
  echo "$NEW" > /srv/.toolmint-bad-commit
  exit 1
}

if [ -f /srv/.toolmint-bad-commit ] && [ "$(cat /srv/.toolmint-bad-commit)" = "$NEW" ]; then
  exit 0   # already failed on this exact commit; wait for a fix
fi

git reset -q --hard "$NEW"
npm ci --no-audit --no-fund >/dev/null 2>&1 || rollback "npm ci"
npm run build >/tmp/toolmint-build.log 2>&1 || { tail -30 /tmp/toolmint-build.log; rollback "build"; }
pm2 restart "$PM2_NAME" >/dev/null && pm2 save >/dev/null
sleep 8
code="$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3001/)"
[ "$code" = "200" ] || rollback "homepage returned HTTP $code"
echo "$(date -Is) OK, live at $NEW"
node scripts/indexnow.mjs >/dev/null 2>&1 || true
