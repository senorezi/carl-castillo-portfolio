#!/usr/bin/env bash
# Puts GitHub's main branch live: pull, install, test, build, switch.
# On the server, as deploy: /srv/carl-castillo-portfolio/scripts/deploy.sh
#
# Each build goes to its own folder in releases/, and `site`, the link Caddy serves,
# is switched to it in one step. If a test or the build fails, nothing changes.
# The first time, install the site file afterwards:
#   sudo caddy-install.sh /srv/carl-castillo-portfolio/deploy/carl-castillo-portfolio.caddy
set -euo pipefail
cd /srv/carl-castillo-portfolio

git fetch --quiet origin main
git merge --ff-only --quiet origin/main
echo "== code: $(git log -1 --format='%h %s')"

echo "== install, test, build"
cd web
export NEXT_TELEMETRY_DISABLED=1
npm ci --no-audit --no-fund --loglevel=error
npm test -- --reporter=dot
npm run build
cd ..

echo "== switch"
release=releases/$(date -u +%Y%m%dT%H%M%SZ)
mkdir -p releases
mv web/out "$release"
ln -sfn "$release" site.next
mv -T site.next site

# Keep the last three releases, to go back to: ln -sfn releases/<name> site
find releases -mindepth 1 -maxdepth 1 -type d | sort | head -n -3 | xargs -r rm -rf
echo "== deployed: $release"
