#!/usr/bin/env bash
# Configura el DNS local + reverse proxy de Apache para la tienda.
# Uso:  sudo bash deploy/setup-dns.sh
# Idempotente: lo puedes correr varias veces sin duplicar nada.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONF_SRC="$SCRIPT_DIR/detodounpoco.apache.conf"
CONF_DST="/etc/apache2/sites-available/detodounpoco.conf"

# Dominios a resolver localmente (cámbialos a .test si prefieres)
HOSTS="detodounpoco.com www.detodounpoco.com api.detodounpoco.com admin.detodounpoco.com"

if [[ $EUID -ne 0 ]]; then
  echo "❌ Córrelo con sudo:  sudo bash deploy/setup-dns.sh" >&2
  exit 1
fi

echo "→ Habilitando módulos de Apache…"
a2enmod proxy proxy_http proxy_wstunnel rewrite headers >/dev/null

echo "→ Instalando virtual host…"
cp "$CONF_SRC" "$CONF_DST"
a2ensite detodounpoco.conf >/dev/null

echo "→ Agregando entradas a /etc/hosts (si faltan)…"
for h in $HOSTS; do
  if ! grep -qE "^[^#]*\b$h\b" /etc/hosts; then
    echo "127.0.0.1   $h" >> /etc/hosts
    echo "   + $h"
  else
    echo "   = $h (ya existía)"
  fi
done

echo "→ Validando configuración…"
apache2ctl configtest

echo "→ Recargando Apache…"
systemctl reload apache2

echo ""
echo "✅ Listo. Cuando levantes la app podrás entrar a:"
echo "     http://detodounpoco.com         (storefront)"
echo "     http://admin.detodounpoco.com   (panel de administración)"
echo ""
echo "ℹ️  Mientras la app no esté corriendo verás 503 — es normal."
