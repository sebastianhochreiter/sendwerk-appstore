# Sendwerk

Sendwerk is a file transfer service you run yourself. Upload a file or several, send a link, done. The recipient opens the link in the browser and downloads without an account.

## What it does

- **Links with rules:** expiry date up to 20 days, optional download limit, optional ZIP of several files
- **Resume:** an interrupted upload continues where it stopped, not from the beginning
- **Mail or link:** send the link yourself or let Sendwerk mail it, in German or English, through your own SMTP server
- **Accounts:** Argon2id hashes, 30 day sessions, a page with your own transfers, an admin page with quotas, blocking and an event log
- **Storage where you want it:** a directory in the volume, or any S3 compatible bucket (Garage, MinIO, Hetzner, R2, Bunny, AWS)

## Why it is small

One static binary, no PHP, no Composer, no database server. Downloads are streamed piece by piece, so the memory does not grow with the number of people downloading. The whole binary is about 10 MB, idle memory around 6 MB.

## First start

1. Install Sendwerk and open it.
2. On first start the container creates an access code, stores it in the data volume and prints it once. You find it in the app log under `access code`.
3. Register with that code, then put your own address into the admin email field above so you reach the admin page.

## Notes

- Set the **public URL** above once you know the domain. Without it, links in mails point to the local address.
- Mail is optional. Without SMTP settings, copy the link and send it yourself.
- The container runs as root so it can write into the mounted data directory. If you prefer a fixed user, use the custom app feature with `user: "10001:10001"` and make the data directory writable for that user first.

Source and documentation: https://github.com/sebastianhochreiter/sendwerk
