#!/usr/bin/env bash
set -e
export IMAGE_TAG="$1"
docker compose -f compose.prod.yml pull app
docker compose -f compose.prod.yml up -d