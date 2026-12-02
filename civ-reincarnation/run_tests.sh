#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/axis"
echo "== test_axis =="
node test_axis.js
echo "== check_sources =="
node check_sources.js
echo "== check_fallback =="
node check_fallback.js
echo "== test_ui =="
node test_ui.js
echo "ALL PASS"
