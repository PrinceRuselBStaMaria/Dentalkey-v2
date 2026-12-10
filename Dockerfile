FROM --platform=$BUILDPLATFORM php:8.4-cli AS build

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl git unzip libicu-dev libpq-dev libzip-dev libonig-dev \
    && docker-php-ext-install -j"$(nproc)" \
    bcmath intl mbstring pcntl pdo_pgsql pgsql zip \
    && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && corepack enable \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
WORKDIR /var/www/html

COPY composer.json composer.lock ./
RUN composer install --no-dev --optimize-autoloader --no-interaction --no-scripts

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN composer dump-autoload --optimize \
    && APP_ENV=production ENABLE_REGISTRATION=false pnpm run build \
    && rm -rf node_modules

FROM php:8.4-cli-alpine AS runtime

RUN apk add --no-cache bash icu-libs libpq libzip oniguruma \
    && apk add --no-cache --virtual .build-deps $PHPIZE_DEPS \
    icu-dev libpq-dev libzip-dev oniguruma-dev \
    && docker-php-ext-install -j"$(nproc)" \
    bcmath intl mbstring pcntl pdo_pgsql pgsql zip \
    && apk del .build-deps \
    && echo "expose_php = Off" > /usr/local/etc/php/conf.d/security.ini

WORKDIR /var/www/html
COPY --from=build /var/www/html /var/www/html

RUN mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    && chmod +x docker/start.sh \
    && chmod -R 775 storage bootstrap/cache

EXPOSE 10000
CMD ["./docker/start.sh"]