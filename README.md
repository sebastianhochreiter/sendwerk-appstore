# Sendwerk app store for Runtipi

A Runtipi app store with one app: [Sendwerk](https://github.com/sebastianhochreiter/sendwerk), a self-hosted file transfer service in Rust.

The official Runtipi app store no longer takes new apps ([explanation](https://github.com/runtipi/runtipi/issues/2317#issuecomment-3217972183)). This store exists so Sendwerk stays installable with one click.

## Add it to Runtipi

1. Open Runtipi, go to **Settings**, then **App stores**.
2. Add this URL:

   ```
   https://github.com/sebastianhochreiter/sendwerk-appstore
   ```

3. Save, then install **Sendwerk** from the store.

Requires Runtipi 4.0 or newer.

## What the app sets up

- Image `ghcr.io/sebastianhochreiter/sendwerk`, amd64
- One volume at `${APP_DATA_DIR}/data`, holding the chunks and the database file
- Sign in required, so the instance is not open to the internet by itself
- An access code is generated on first start and printed in the app log

## Updating the app

Change `version` in `apps/sendwerk/config.json`, set the same tag in `apps/sendwerk/docker-compose.json`, bump `tipi_version` and `updated_at`, then push.

## Checks

```bash
npm install
node __tests__/validate.mjs
```

The GitHub workflow runs the same validation on every push.

## Licence

AGPL-3.0-or-later, same as Sendwerk. See `LICENSE`.
