#!/usr/bin/env bash
# =============================================================================
# ToolMint server setup — Ubuntu 24.04 (Contabo Cloud VPS)
#
# Installs, in this order:
#   1. System updates, swap, firewall, fail2ban
#   2. SoftEther VPN Server 4.41 RTM  (VPN for personal use)
#   3. Node.js 22 + PM2 + Google Chrome (for the HTML-to-PDF tool)
#   4. The ToolMint website from GitHub, built and kept running by PM2
#   5. Caddy web server with automatic HTTPS for toolmint.tools
#
# Run as root:   sed -i 's/\r$//' server-setup.sh && bash server-setup.sh
# Safe to re-run: finished steps are skipped or refreshed.
# =============================================================================
set -euo pipefail

DOMAIN="toolmint.tools"
APP_DIR="/srv/toolmint"
REPO_URL="https://github.com/Ashwin-z/Tool---Site.git"
BRANCH="${BRANCH:-relaunch-invoice-generator}"
APP_PORT=3001
SE_DIR="/opt/vpnserver"
SE_URL="https://github.com/SoftEtherVPN/SoftEtherVPN_Stable/releases/download/v4.41-9787-rtm/softether-vpnserver-v4.41-9787-rtm-2023.03.14-linux-x64-64bit.tar.gz"
VPN_HUB="VPN"
VPN_USER="ashwin"

green() { printf '\n\033[1;32m==> %s\033[0m\n' "$*"; }
warn()  { printf '\n\033[1;33m!!  %s\033[0m\n' "$*"; }
die()   { printf '\n\033[1;31mERROR: %s\033[0m\n' "$*"; exit 1; }

[[ $EUID -eq 0 ]] || die "Run this as root (log in as root, or use: sudo bash server-setup.sh)"
. /etc/os-release
[[ "${ID:-}" == "ubuntu" ]] || warn "This script was written for Ubuntu 24.04; you have ${PRETTY_NAME:-unknown}. Continuing anyway."

PUBLIC_IP="$(curl -4 -fsS https://api.ipify.org || hostname -I | awk '{print $1}')"

# ----------------------------------------------------------------------------
# Passwords (letters and numbers only — special characters break vpncmd)
# ----------------------------------------------------------------------------
ask_pw() {
  local prompt="$1" a b
  while true; do
    read -rsp "$prompt: " a; echo
    read -rsp "Type it again: " b; echo
    [[ "$a" == "$b" ]] || { warn "They don't match, try again."; continue; }
    [[ "$a" =~ ^[A-Za-z0-9]{8,}$ ]] || { warn "Use at least 8 letters/numbers, no symbols."; continue; }
    REPLY="$a"; return
  done
}

if [[ ! -f "$SE_DIR/.configured" ]]; then
  echo "Choose two passwords (at least 8 letters/numbers, no symbols). Write them down."
  ask_pw "1) VPN login password for user '$VPN_USER'"; VPN_PASS="$REPLY"
  ask_pw "2) SoftEther admin password (for Server Manager)"; SE_ADMIN="$REPLY"
fi

# ----------------------------------------------------------------------------
green "1/5  Updating the system and installing base packages"
# ----------------------------------------------------------------------------
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get -y -o Dpkg::Options::="--force-confold" upgrade
apt-get install -y build-essential curl git ufw fail2ban ca-certificates gnupg \
  debian-keyring debian-archive-keyring apt-transport-https

# Swap: building the website needs ~2 GB of memory; swap is a safety net.
if ! swapon --show | grep -q .; then
  fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  grep -q '/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

# Firewall: SSH, website, and SoftEther ports (443 is kept for the website).
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp
for p in 992 1194 5555 8443; do ufw allow ${p}/tcp; done
ufw --force enable
systemctl enable --now fail2ban

# ----------------------------------------------------------------------------
green "2/5  Installing SoftEther VPN Server"
# ----------------------------------------------------------------------------
if [[ ! -x "$SE_DIR/vpnserver" ]]; then
  tmp="$(mktemp -d)"
  curl -fL "$SE_URL" -o "$tmp/se.tgz"
  tar -xzf "$tmp/se.tgz" -C "$tmp"
  # Older builds ask to accept the licence during make; answer "1" (yes).
  set +o pipefail
  ( cd "$tmp/vpnserver" && yes 1 | make >/dev/null )
  set -o pipefail
  mv "$tmp/vpnserver" "$SE_DIR"
  chmod 600 "$SE_DIR"/*
  chmod 700 "$SE_DIR/vpnserver" "$SE_DIR/vpncmd"
  rm -rf "$tmp"
fi

cat > /etc/systemd/system/softether-vpnserver.service <<EOF
[Unit]
Description=SoftEther VPN Server
After=network-online.target
Wants=network-online.target

[Service]
Type=forking
ExecStart=$SE_DIR/vpnserver start
ExecStop=$SE_DIR/vpnserver stop
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now softether-vpnserver
sleep 4

if [[ ! -f "$SE_DIR/.configured" ]]; then
  VC="$SE_DIR/vpncmd localhost:5555 /SERVER"
  # </dev/null: never let vpncmd sit waiting for keyboard input.
  $VC /CMD ServerPasswordSet "$SE_ADMIN" </dev/null >/dev/null || true
  V="$VC /PASSWORD:$SE_ADMIN"
  $V /CMD ServerInfoGet </dev/null >/dev/null || die "Could not log in to SoftEther with the admin password."
  # Free port 443 for the website; add 8443 as an extra HTTPS-like VPN port.
  $V /CMD ListenerDelete 443 </dev/null >/dev/null || true
  $V /CMD ListenerCreate 8443 </dev/null >/dev/null || true
  $V /CMD HubDelete DEFAULT </dev/null >/dev/null || true
  $V /CMD HubCreate "$VPN_HUB" /PASSWORD:"$SE_ADMIN" </dev/null >/dev/null || true
  $V /HUB:"$VPN_HUB" /CMD SecureNatEnable </dev/null >/dev/null
  $V /HUB:"$VPN_HUB" /CMD UserCreate "$VPN_USER" /GROUP:none /REALNAME:none /NOTE:none </dev/null >/dev/null || true
  $V /HUB:"$VPN_HUB" /CMD UserPasswordSet "$VPN_USER" /PASSWORD:"$VPN_PASS" </dev/null >/dev/null
  touch "$SE_DIR/.configured"
fi

# ----------------------------------------------------------------------------
green "3/5  Installing Node.js 22, PM2 and Google Chrome"
# ----------------------------------------------------------------------------
if ! command -v node >/dev/null || [[ "$(node -v)" != v22* ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
command -v pm2 >/dev/null || npm install -g pm2
if ! command -v google-chrome >/dev/null; then
  curl -fsSL -o /tmp/chrome.deb https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb \
    && apt-get install -y /tmp/chrome.deb \
    || warn "Chrome install failed — only the HTML-to-PDF tool needs it. Everything else works."
  rm -f /tmp/chrome.deb
fi

# ----------------------------------------------------------------------------
green "4/5  Downloading and building the website (takes a few minutes)"
# ----------------------------------------------------------------------------
if [[ -d "$APP_DIR/.git" ]]; then
  git -C "$APP_DIR" fetch origin "$BRANCH"
  git -C "$APP_DIR" checkout -B "$BRANCH" "origin/$BRANCH"
else
  git clone -b "$BRANCH" "$REPO_URL" "$APP_DIR"
fi
cd "$APP_DIR"

if [[ ! -f .env.production ]]; then
  cat > .env.production <<EOF
NODE_ENV=production
PORT=$APP_PORT
CHROME_PATH=/usr/bin/google-chrome
# Fill these in later, then run: bash scripts/server-update.sh
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_AD_SLOT_DOC=
NEXT_PUBLIC_AD_SLOT_CONTENT=
NEXT_PUBLIC_HIRE_URL=
NEXT_PUBLIC_WHATSAPP=
NEXT_PUBLIC_HIRE_EMAIL=
EOF
  chmod 600 .env.production
fi

npm ci --no-audit --no-fund
npm run build

if pm2 describe toolmint >/dev/null 2>&1; then
  pm2 restart toolmint
else
  pm2 start npm --name toolmint --cwd "$APP_DIR" -- start -- -p "$APP_PORT"
fi
pm2 save
pm2 startup systemd -u root --hp /root >/dev/null

sleep 5
code="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$APP_PORT/")"
[[ "$code" == "200" ]] || die "The website did not start (HTTP $code). Run: pm2 logs toolmint"

# ----------------------------------------------------------------------------
green "5/5  Setting up Caddy (HTTPS web server)"
# ----------------------------------------------------------------------------
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y
  apt-get install -y caddy
fi
cat > /etc/caddy/Caddyfile <<EOF
www.$DOMAIN {
	redir https://$DOMAIN{uri} permanent
}

$DOMAIN {
	encode zstd gzip
	reverse_proxy 127.0.0.1:$APP_PORT
}
EOF
systemctl enable caddy
systemctl restart caddy

# ----------------------------------------------------------------------------
cat <<EOF

=====================================================================
 DONE
=====================================================================

 VPN (SoftEther) — add a NEW connection in SoftEther VPN Client Manager:
   Host name : $PUBLIC_IP
   Port      : 5555   (if blocked from Russia, try 992, then 8443, then 1194)
   Virtual Hub: $VPN_HUB
   User name : $VPN_USER
   Password  : the VPN password you chose

 Server Manager (admin): connect to $PUBLIC_IP port 5555 with the admin password.

 Website: running on this server. It goes live on https://$DOMAIN once
 the domain points here:
   Name.com -> My Domains -> $DOMAIN -> Manage DNS Records
   - A record, host "@"   -> $PUBLIC_IP
   - A record, host "www" -> $PUBLIC_IP
   - Delete any AAAA records (or point them to this server's IPv6)
 HTTPS certificates are issued automatically a few minutes after DNS updates.

 Useful commands:
   pm2 logs toolmint          website logs
   systemctl status caddy     web server status
   bash $APP_DIR/scripts/server-update.sh    deploy the latest code
=====================================================================
EOF
