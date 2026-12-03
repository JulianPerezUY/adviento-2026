#!/usr/bin/env bash
# Arma la carpeta _site que se publica.
# Los días cifrados (bloqueados/NN.enc) solo se descifran cuando ya es la hora de apertura:
# las 8:00 (hora de Uruguay, UTC-3) del día NN de diciembre de 2026.
# Se necesita la variable DIAS_KEY (en GitHub es un secreto; localmente, material/clave-dias.txt).
# Para probar: NOW_OVERRIDE=<segundos epoch> simula otra hora.
set -euo pipefail

OUT=_site
rm -rf "$OUT"
mkdir -p "$OUT/media"
cp index.html "$OUT/"
cp -r media/. "$OUT/media/" 2>/dev/null || true
cp dias.js "$OUT/dias.js"
touch "$OUT/.nojekyll"

NOW="${NOW_OVERRIDE:-$(date +%s)}"

shopt -s nullglob
for f in bloqueados/*.enc; do
  n="$(basename "$f" .enc)"
  reveal="$(date -d "2026-12-$n 08:00:00 -0300" +%s)"
  if [ "$NOW" -ge "$reveal" ] || { [ -f revelados-antes.txt ] && grep -qx "$n" revelados-antes.txt; }; then
    tmp="$(mktemp -d)"
    openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:DIAS_KEY -in "$f" | tar -xz -C "$tmp"
    printf '\n' >> "$OUT/dias.js"
    cat "$tmp/dia.js" >> "$OUT/dias.js"
    if [ -d "$tmp/media" ]; then cp -r "$tmp/media/." "$OUT/media/"; fi
    rm -rf "$tmp"
    echo "revelado: día $n"
  else
    echo "bloqueado: día $n (se abre $(date -d "@$reveal" -u +%Y-%m-%dT%H:%MZ))"
  fi
done
