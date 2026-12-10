#!/usr/bin/env bash
set -e

if ! composer ci:check; then
    pnpm run check:fix
    composer ci:check
fi

composer audit
pnpm audit --audit-level=high
pnpm run build
echo "all checks passed"