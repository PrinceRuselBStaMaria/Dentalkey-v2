#!/usr/bin/env bash
set -e
curl $CURL_OPTS -sS -o /dev/null -f --retry 5 --retry-delay 3 --retry-connrefused "$1"
echo "healthy"