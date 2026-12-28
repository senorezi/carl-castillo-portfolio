#!/usr/bin/env bash
# The server's shared base, used by every project on it. Safe to re-run. As root:
#   server/setup.sh [SITE.caddy...]
#
# Pass a site file when switching an existing server to the shared Caddyfile, so
# the site moves over in the same reload and never goes offline.
#
# Installs the swap file, Postgres, Caddy's main config, the Cloudflare-only firewall rules
# and the log limits. Each project's own setup script installs the rest: its
# folders, users, settings, units and site file. Before this script, a new server
# needs the one-time steps in server/README.md.
set -euo pipefail
here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)

if [ "$(id -u)" -ne 0 ]; then
  echo "setup: run as root (sudo)" >&2
  exit 1
fi
for user in deploy caddy; do
  if ! id "$user" >/dev/null 2>&1; then
    echo "setup: there's no '$user' user; see server/README.md" >&2
    exit 1
  fi
done

# Swap: a safety margin for `next build`, which needs several hundred MB on top of
# the running sites. Low swappiness: used only when memory is short.
if ! grep -qE '^/swapfile[[:space:]]' /proc/swaps; then
  if [ ! -e /swapfile ]; then
    # Prepared under another name, so an interrupted run never leaves a bad /swapfile.
    rm -f /swapfile.new
    (umask 077 && fallocate -l 2G /swapfile.new)
    mkswap /swapfile.new >/dev/null
    mv /swapfile.new /swapfile
  fi
  swapon /swapfile
fi
if ! grep -qE '^/swapfile[[:space:]]' /etc/fstab; then
  echo '/swapfile none swap sw 0 0' >>/etc/fstab
fi
echo 'vm.swappiness=10' >/etc/sysctl.d/90-swappiness.conf
sysctl --quiet --load /etc/sysctl.d/90-swappiness.conf

# Postgres, from Ubuntu, for the projects that use it. Each project's own setup makes its
# databases and roles. The locale makes a new cluster UTF-8 whatever root's own is;
# needrestart only lists the services it would otherwise restart (the running sites).
if ! command -v pg_lsclusters >/dev/null; then
  apt-get update -q
  LC_ALL=C.UTF-8 DEBIAN_FRONTEND=noninteractive NEEDRESTART_MODE=l \
    apt-get install -y -q --no-install-recommends postgresql
fi
version=$(pg_lsclusters --no-header | awk '$2 == "main" { print $1 }' | sort -V | tail -n 1)
if [ -z "$version" ]; then
  echo "setup: Postgres is installed but has no \"main\" cluster: see pg_lsclusters" >&2
  exit 1
fi
# No network port at all: everything on this server uses the local socket.
local_only=/etc/postgresql/$version/main/conf.d/local-only.conf
if [ ! -e "$local_only" ]; then
  printf '%s\n' "# From the shared base's setup.sh: the local socket only, no network port." \
    "listen_addresses = ''" >"$local_only"
  chmod 644 "$local_only"
  systemctl restart "postgresql@$version-main"
fi

# journald: keep 14 days of service logs, as Past Discounts' privacy page says.
install -d -m 755 /etc/systemd/journald.conf.d
printf '[Journal]\nMaxRetentionSec=14day\n' >/etc/systemd/journald.conf.d/retention.conf
systemctl restart systemd-journald

# Origin certificates: one pair per domain (NAME.pem and NAME-key.pem), copied to
# the server by hand. Caddy can read the keys; other users can't.
install -d -m 750 -o root -g caddy /etc/caddy/certs
for f in /etc/caddy/certs/*.pem; do
  [ -e "$f" ] || continue
  chown root:caddy "$f"
  case $f in
    *-key.pem) chmod 640 "$f" ;;
    *) chmod 644 "$f" ;;
  esac
done

# Caddy's log folder, before anything validates or reloads the config.
install -d -m 755 -o caddy -g caddy /var/log/caddy
chown -R caddy:caddy /var/log/caddy

# Firewall and Caddy's trusted proxies: Cloudflare only, refreshed weekly.
install -m 755 "$here/cloudflare-ips.sh" "$here/caddy-install.sh" /usr/local/sbin/
install -m 644 "$here"/systemd/cloudflare-ips.service "$here"/systemd/cloudflare-ips.timer /etc/systemd/system/
systemctl daemon-reload
/usr/local/sbin/cloudflare-ips.sh
systemctl enable --quiet --now cloudflare-ips.timer

/usr/local/sbin/caddy-install.sh --base "$here" "$@"

echo "setup: done"
