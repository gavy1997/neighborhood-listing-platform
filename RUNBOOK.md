# Oakridge Residences | Operations runbook

## Services and deployment

Run the Compose and npm commands in this runbook from the repository’s `week8-release/` directory.

The frontend and health endpoint are at `http://localhost:8080/` and `http://localhost:8080/health` by default. NGINX forwards `/api/properties` and `/api/sponsors` to Express. PostgreSQL and Redis use the private Compose network.

For staging, use the team's authorized Docker-capable Linux host. Set `FRONTEND_URL` to the exact HTTPS origin, generate deployment-specific credentials, and retain the default loopback binding when the TLS proxy runs on the host. Configure the host TLS proxy to forward that domain to `127.0.0.1:8080`. The public staging URL is pending. Confirm backups and record the release revision before updating.

```sh
docker compose -f docker-compose.prod.yml config --quiet
docker compose -f docker-compose.prod.yml up --build -d
curl --fail-with-body -sS http://localhost:8080/health
curl --fail-with-body -sS http://localhost:8080/api/properties
BASE_URL=http://localhost:8080 npm run test:e2e
```

Update the exact public origin check to target the deployed staging host. Require a PR approval and the `build-and-audit` status in the repository where this workflow is run. The existing Next.js production project has its own release process.

## Optional upstream check

Supply an approved RESO endpoint and token through the hosting secret store, and configure `ADMIN_API_KEY` locally. The optional BullMQ worker validates response shape and retries twice after failures. It records counts and performs no listing writes. Live MLS import and licensing remain outside this verification prototype. Run the request from within the API container because NGINX does not publish the admin route:

```sh
docker compose -f docker-compose.prod.yml exec -T api node --input-type=module -e '
  const response = await fetch("http://127.0.0.1:5000/api/admin/trigger-sync", {
    method: "POST", headers: { "x-admin-api-key": process.env.ADMIN_API_KEY }
  });
  console.log(response.status, await response.text());
  if (response.status !== 202) process.exitCode = 1;
'
docker compose -f docker-compose.prod.yml logs --since 2m api
```

For key rotation, replace the admin key in the approved secret store, recreate the API with `docker compose -f docker-compose.prod.yml up -d --force-recreate api`, and confirm the previous key is rejected before closing the incident. PostgreSQL role passwords require a coordinated database-side rotation and application credential update. Changing the Compose environment for an initialized PostgreSQL volume does not update its stored role password.

## Backup and restore rehearsal

Use the running non-production services and keep backups private.

```sh
umask 077
mkdir -p backups
backup="backups/oakridge-$(date +%F-%H%M%S).dump"
docker compose -f docker-compose.prod.yml exec -T db sh -c '
  pg_dump -Fc -U "$POSTGRES_USER" -d "$POSTGRES_DB"
' > "$backup"
test -s "$backup"
docker compose -f docker-compose.prod.yml exec -T db sh -c '
  createdb -U "$POSTGRES_USER" oakridge_restore_rehearsal
'
docker compose -f docker-compose.prod.yml exec -T db sh -c '
  pg_restore --exit-on-error --single-transaction --no-owner -U "$POSTGRES_USER" -d oakridge_restore_rehearsal
' < "$backup"
docker compose -f docker-compose.prod.yml exec -T db sh -c '
  psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d oakridge_restore_rehearsal -c "SELECT count(*) FROM properties"
'
```

Use a fresh rehearsal database name for later runs and compare the counts with the source. A rehearsal on the isolated Docker stack restored all three seed records into a separate PostgreSQL database. See the Docker runtime evidence artifact on the [passing PR check](https://github.com/gavy1997/neighborhood-listing-platform/actions/runs/47754502719).

## Rollback

Keep a release log with the prior healthy commit, image digest, backup location, and migration compatibility. On failed smoke checks, stop promotion. Re-deploy the last verified image or recreate the stack from a clean checkout at the last good revision. Preserve the database volume and restore only when a change makes the prior application incompatible and the owner has approved the recovery point. Verify health, listing content, the sponsor response, and keyboard search before restoring traffic. Capture the failing HTTP status or job log with the release revision in the incident record. A production rollback drill is pending.
