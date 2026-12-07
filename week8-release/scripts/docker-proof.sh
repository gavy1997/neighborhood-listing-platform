#!/usr/bin/env bash
set -euo pipefail

# Run from the Week 8 project directory against its disposable production-style stack.
compose=(docker compose -f docker-compose.prod.yml)
base_url="${BASE_URL:-http://localhost:8080}"
backup="$(mktemp)"
trap 'rm -f "$backup"' EXIT
docker compose version
"${compose[@]}" ps

api_user="$("${compose[@]}" exec -T api whoami)"
client_user="$("${compose[@]}" exec -T client whoami)"
printf 'API runtime user: %s\nClient runtime user: %s\n' "$api_user" "$client_user"
[[ "$api_user" == node && "$client_user" == nginx ]]

printf '\nDatabase health\n'
curl -fsS "$base_url/health" | tee /dev/stderr | grep -q '"database":"connected"'
printf '\nSeed listings\n'
curl -fsS "$base_url/api/properties" | "${compose[@]}" exec -T api node -e 'let s="";process.stdin.on("data",d=>s+=d);process.stdin.on("end",()=>{const rows=JSON.parse(s);if(rows.length!==3)process.exitCode=1;console.log(rows.map(r=>r.id+" "+r.title).join("\n"))})'

printf '\nBackup and isolated restore\n'
"${compose[@]}" exec -T db sh -eu -c 'pg_dump -Fc -U "$POSTGRES_USER" -d "$POSTGRES_DB"' > "$backup"
test -s "$backup"
target="week8_restore_$$"
"${compose[@]}" exec -T db sh -eu -c 'createdb -U "$POSTGRES_USER" "$1"' sh "$target"
"${compose[@]}" exec -T db sh -eu -c 'pg_restore --exit-on-error --single-transaction --no-owner -U "$POSTGRES_USER" -d "$1"' sh "$target" < "$backup"
restored="$("${compose[@]}" exec -T db sh -eu -c 'psql -v ON_ERROR_STOP=1 -At -U "$POSTGRES_USER" -d "$1" -c "SELECT count(*) FROM properties"' sh "$target")"
printf 'Restored property count: %s\n' "$restored"
[[ "$restored" == 3 ]]

printf '\nCORS rejection and HTTP headers\n'
headers="$(curl -isS -H 'Origin: https://unapproved.invalid' "$base_url/api/properties")"
filtered="$(printf '%s\n' "$headers" | tr -d '\r')"
printf '%s\n' "$filtered" | sed -n '1,/^$/p'
printf '%s\n' "$filtered" | grep -qiE '^HTTP/[0-9.]+ 403'
printf '%s\n' "$filtered" | grep -qi '^x-content-type-options: nosniff'
printf '%s\n' "$filtered" | grep -qi '^x-frame-options: sameorigin'
if printf '%s\n' "$filtered" | grep -qiE '^(access-control-allow-origin|x-powered-by):'; then
  printf 'Unexpected CORS or framework header\n' >&2
  exit 1
fi

printf '\nInvalid input\n'
invalid="$(curl -isS "$base_url/api/properties?minPrice=-500" | tr -d '\r')"
printf '%s\n' "$invalid"
printf '%s\n' "$invalid" | grep -qE '^HTTP/[0-9.]+ 400'
printf '%s\n' "$invalid" | grep -q 'Invalid minPrice parameter'

printf '\nRate limit after bounded local requests\n'
last=''
for ((i=1; i<=105; i++)); do
  last="$(curl -sS -o /dev/null -w '%{http_code}' "$base_url/api/properties")"
done
printf 'Final status: %s\n' "$last"
[[ "$last" == 429 ]]
