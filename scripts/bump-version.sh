#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

VERSION="${1:-}"
if [ -z "$VERSION" ]; then
  echo "Usage: $0 <version>"
  echo "Example: $0 2.0.28"
  exit 1
fi

# Strip leading 'v' if present
VERSION="${VERSION#v}"

if ! echo "$VERSION" | grep -qE '^[0-9]+\.[0-9]+\.[0-9]+(-[a-zA-Z0-9.]+)?$'; then
  echo "Error: version must match semver (e.g. 2.0.28 or 2.0.28-rc1)"
  exit 1
fi

CURRENT="$(node -p "require('./package.json').version")"
if [ "$VERSION" = "$CURRENT" ]; then
  echo "Error: version $VERSION is already the current version"
  exit 1
fi

echo "==> Bumping $CURRENT -> v$VERSION"
echo ""

# 1. Update package.json
echo "==> [1/6] Updating package.json version"
node -e "
const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
pkg.version = '$VERSION';
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
"

# 2. Update Python pyproject.toml
echo "==> [2/6] Updating gen/python/pyproject.toml version"
sed -i.bak "s/^version = \".*\"/version = \"$VERSION\"/" gen/python/pyproject.toml
rm -f gen/python/pyproject.toml.bak

# 3. Regenerate all bindings
echo "==> [3/6] Running buf generate"
buf generate

# 4. Sync pnpm lockfile
echo "==> [4/6] Syncing pnpm lockfile"
pnpm install --no-frozen-lockfile

# 5. Build TypeScript -> JavaScript
echo "==> [5/6] Building TypeScript"
pnpm build

# 6. Commit, tag, push
echo "==> [6/6] Committing and pushing"
BRANCH="$(git rev-parse --abbrev-ref HEAD)"

if [ -n "$(git status --porcelain)" ]; then
  git add .
  git commit -m "chore: bump version to v$VERSION"
else
  echo "==> No changes to commit, creating tag only"
fi

git tag -a "v$VERSION" -m "v$VERSION"

echo ""
echo "==> Pushing $BRANCH and tag v$VERSION"
git push origin "$BRANCH"
git push origin "v$VERSION"

echo ""
echo "==> Done — v$VERSION is released"
echo "    CI will publish npm + PyPI packages automatically."
