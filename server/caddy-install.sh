#!/usr/bin/env bash
# Installs Caddy config safely: builds the complete new config in a staging folder,
# validates it there, and only then replaces the live files and reloads Caddy. If
# the config is invalid, nothing changes and the sites keep serving.
#
# Installed to /usr/local/sbin/caddy-install.sh by setup.sh. Run as root:
#   caddy-install.sh SITE.caddy...               add or update site files
#   caddy-install.sh --base DIR [SITE.caddy...]  also the Caddyfile and snippets in DIR
set -euo pipefail
live=/etc/caddy

base=
if [ "${1:-}" = --base ]; then
  base=${2:?--base needs a folder}
  shift 2
fi
if [ -z "$base" ] && [ $# -eq 0 ]; then
  echo "usage: caddy-install.sh [--base DIR] [SITE.caddy...]" >&2
  exit 2
fi

stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
mkdir "$stage/sites"

# The live config first, then the new files over it.
for f in Caddyfile snippets.caddy cloudflare-ips.caddy; do
  if [ -e "$live/$f" ]; then cp "$live/$f" "$stage/$f"; fi
done
for f in "$live"/sites/*.caddy; do
  if [ -e "$f" ]; then cp "$f" "$stage/sites/"; fi
done
if [ -n "$base" ]; then
  cp "$base/Caddyfile" "$base/snippets.caddy" "$stage/"
fi
for site in "$@"; do
  case $site in
    *.caddy) cp "$site" "$stage/sites/" ;;
    *) echo "caddy-install: $site isn't a .caddy file" >&2; exit 2 ;;
  esac
done

# Without this, a site file would be installed but never read.
if ! grep -q '^import sites/' "$stage/Caddyfile"; then
  echo "caddy-install: $live/Caddyfile isn't the shared one; run server/setup.sh first" >&2
  exit 1
fi
# Caddy accepts a config with no sites, which would take every site offline.
if [ -z "$(ls -A "$stage/sites")" ]; then
  echo "caddy-install: no site files; pass at least one, or every site goes offline" >&2
  exit 1
fi

# Validate as the caddy user: it opens the log files, and as root it would create
# them root-owned, so the reload would fail.
chgrp -R caddy "$stage"
chmod -R u=rwX,g=rX,o= "$stage"
if ! out=$(runuser -u caddy -- caddy validate --adapter caddyfile --config "$stage/Caddyfile" 2>&1); then
  printf '%s\n' "$out" >&2
  echo "caddy-install: the config is invalid; nothing was changed" >&2
  exit 1
fi

install -d -m 755 "$live/sites"
install -m 644 "$stage"/sites/*.caddy "$live/sites/"
if [ -n "$base" ]; then
  install -m 644 "$stage/snippets.caddy" "$stage/Caddyfile" "$live/"
fi
systemctl reload caddy
echo "caddy-install: serving $(cd "$live/sites" && echo *.caddy)"
