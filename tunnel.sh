#!/bin/sh
set -eu

name=gis-aldio-dev
host=gis.aldio.dev
origin=http://127.0.0.1:8080

curl -fsSI "$origin" >/dev/null || { echo 'Start node serve.mjs first.' >&2; exit 1; }
if [ -n "${TUNNEL_TOKEN:-}" ]; then
  exec cloudflared tunnel run
fi

if [ ! -f "${TUNNEL_ORIGIN_CERT:-$HOME/.cloudflared/cert.pem}" ]; then
  echo 'Run cloudflared tunnel login and authorize aldio.dev first.' >&2
  exit 1
fi

existing=$(cloudflared tunnel list --name "$name" --output json)
case "$(printf '%s' "$existing" | tr -d '[:space:]')" in
  '[]'|null) cloudflared tunnel create "$name" ;;
esac
cloudflared tunnel route dns "$name" "$host"
exec cloudflared tunnel run --url "$origin" "$name"
