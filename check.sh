#!/usr/bin/env bash
set -e

if ! composer ci:check; then
    pnpm run check:fix
    composer ci:check
fi
composer test
composer audit
pnpm audit --audit-level=high
php artisan checkpoint:scan
pnpm run build
echo "all checks passed"