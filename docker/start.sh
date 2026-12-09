#!/usr/bin/env bash
set -e

php artisan config:clear
php artisan migrate --force
if [ "$RUN_SEED" = "true" ]; then
    php artisan db:seed --force
fi
php artisan config:cache
php artisan route:cache
php artisan view:cache

export PHP_CLI_SERVER_WORKERS=${PHP_CLI_SERVER_WORKERS:-4}
exec php artisan serve --host=0.0.0.0 --port="${PORT:-10000}" --no-reload
