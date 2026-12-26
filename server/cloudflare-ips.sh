#!/usr/bin/env bash
# Lets only Cloudflare reach ports 80 and 443, so visitors can't bypass it by
# using the server's IP address. Also writes Cloudflare's ranges for Caddy, so
# its logs show the visitor's address.
#
# Run as root. Installed to /usr/local/sbin/cloudflare-ips.sh and run weekly by
# cloudflare-ips.timer (see server/setup.sh).
set -euo pipefail

v4=$(curl -fsS --max-time 30 https://www.cloudflare.com/ips-v4)
v6=$(curl -fsS --max-time 30 https://www.cloudflare.com/ips-v6)
ranges=$(printf '%s\n%s\n' "$v4" "$v6" | grep -E '^[0-9a-fA-F:.]+/[0-9]+$' || true)

# A failed or odd download must not remove the current rules.
count=$(printf '%s\n' "$ranges" | grep -c . || true)
if [ "$count" -lt 10 ]; then
  echo "cloudflare-ips: got only $count ranges; leaving the firewall unchanged" >&2
  exit 1
fi

# Firewall: add the current ranges, then remove rules for ranges no longer listed.
wanted=$(mktemp)
trap 'rm -f "$wanted"' EXIT
printf '%s\n' "$ranges" | sort -u >"$wanted"
while read -r range; do
  ufw allow proto tcp from "$range" to any port 80,443 comment cloudflare >/dev/null
done <"$wanted"
ufw status | awk '/# cloudflare$/ {print $(NF-2)}' | sort -u | while read -r range; do
  if ! grep -qxF "$range" "$wanted"; then
    ufw --force delete allow proto tcp from "$range" to any port 80,443 >/dev/null || true
  fi
done

# Caddy: a trusted_proxies line, imported into the Caddyfile's servers block.
tmp=$(mktemp /etc/caddy/cloudflare-ips.XXXXXX)
printf 'trusted_proxies static %s\n' "$(tr '\n' ' ' <"$wanted")" >"$tmp"
chmod 644 "$tmp"
mv "$tmp" /etc/caddy/cloudflare-ips.caddy
if systemctl is-active --quiet caddy; then
  systemctl reload caddy
fi

echo "cloudflare-ips: $count ranges allowed on ports 80 and 443"
