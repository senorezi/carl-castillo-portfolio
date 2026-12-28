# The server's shared base

Four sites share one server. This folder holds what belongs to all of them; each project's repository installs its own folders, users, settings, systemd units and Caddy site file.

| File | What it does |
|---|---|
| `setup.sh` | Installs everything below, plus a 2 GB swap file, Postgres (local socket only, no network port) and a 14-day limit on service logs. Safe to re-run |
| `Caddyfile` | Caddy's global settings; imports the snippets and every file in `/etc/caddy/sites/` |
| `snippets.caddy` | The security headers and the access log that every site file imports |
| `caddy-install.sh` | Validates the complete new Caddy config before replacing the live one. Projects use it to install their site file |
| `cloudflare-ips.sh`, `systemd/cloudflare-ips.*` | Lets only Cloudflare reach ports 80 and 443; refreshed weekly |

## Run it

On the server, as root:

```bash
# Every time after the first
sudo /srv/carl-castillo-portfolio/server/setup.sh

# The first time: pass the site already being served, so it moves over in the same reload
sudo /srv/carl-castillo-portfolio/server/setup.sh /srv/<project>/deploy/caddy/<site>.caddy
```

## A new server

`setup.sh` expects these, done once by hand:

1. Ubuntu with automatic security updates (`unattended-upgrades`), `fail2ban`, and SSH that accepts keys only, with no root login.
2. `ufw` enabled, allowing SSH and nothing else. `cloudflare-ips.sh` opens the web ports.
3. Caddy 2.11 or newer from Caddy's own package repository, which creates the `caddy` user.
4. A `deploy` user with sudo, which owns the clones in `/srv`.
5. Each domain's Cloudflare origin certificate in `/etc/caddy/certs/`, as `NAME.pem` and `NAME-key.pem`.

## A site file

```caddyfile
example.com {
	tls /etc/caddy/certs/NAME.pem /etc/caddy/certs/NAME-key.pem
	encode zstd gzip
	import security_headers
	import access_log example
	reverse_proxy 127.0.0.1:3000
}
```

Copyright © 2026 Carl Castillo. All rights reserved.
