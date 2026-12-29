#!/bin/bash
set -e

CLI_PATH="../bin/ares-datasource.js"
OUT_DIR="./output"

echo "=== Generazione di un DataSource Setting (Modalita' Non-Interattiva) ==="
node "$CLI_PATH" --type datasource --name AppDb --driver postgres --outDir "$OUT_DIR/datasources"

echo ""
echo "=== Generazione di un DataSourceQuery Setting (Modalita' Non-Interattiva) ==="
node "$CLI_PATH" --type query --name createUser --connection default --outDir "$OUT_DIR/queries"

echo ""
echo "=== Scaffolding completato con successo. I file generati si trovano in $OUT_DIR ==="
