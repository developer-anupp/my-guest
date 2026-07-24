#!/bin/sh

set -e

docker compose down

# docker compose build --no-cache
docker compose build

docker compose up -d

# docker compose exec backend python scripts/seed_demo_data.py
docker compose exec backend python -m scripts.seed_demo_data