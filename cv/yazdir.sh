#!/bin/bash
# CV'yi A4 PDF yapar. Telefon veya metin değişince bunu çalıştırın.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/Bayram Can Aslan - CV.pdf"
timeout 20 google-chrome \
  --headless --disable-gpu --no-sandbox --no-pdf-header-footer \
  --print-to-pdf="$OUT" \
  "file://$ROOT/cv/index.html" >/tmp/cv-yazdir.log 2>&1 || true
test -s "$OUT"
echo "Yazıldı: $OUT"
