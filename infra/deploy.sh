#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
OUT_DIR="$ROOT_DIR/out"

RESOURCE_GROUP="rg-corvalent-demo"
APP_NAME="swa-corvalent-demo"

echo "==> Building static export..."
cd "$ROOT_DIR"
npm run build

if [ ! -d "$OUT_DIR" ]; then
  echo "ERROR: Build output directory '$OUT_DIR' not found."
  exit 1
fi

echo "==> Fetching SWA deployment token..."
DEPLOYMENT_TOKEN=$(az staticwebapp secrets list \
  --name "$APP_NAME" \
  --resource-group "$RESOURCE_GROUP" \
  --query "properties.apiKey" \
  --output tsv)

if [ -z "$DEPLOYMENT_TOKEN" ]; then
  echo "ERROR: Could not retrieve deployment token. Is the app provisioned?"
  exit 1
fi

echo "==> Deploying to Azure Static Web Apps..."
npx @azure/static-web-apps-cli deploy "$OUT_DIR" \
  --deployment-token "$DEPLOYMENT_TOKEN" \
  --env production

echo ""
echo "==> Deploy complete."
echo "    App: https://$(az staticwebapp show \
  --name "$APP_NAME" \
  --resource-group "$RESOURCE_GROUP" \
  --query defaultHostname \
  --output tsv)"
