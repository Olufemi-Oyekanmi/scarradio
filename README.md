# The Scar Radio on Cloudflare

Needs Node.js 22 or newer. Run every command from this folder.

## 1. Add your site
Copy the CONTENTS of `public_html` into `public/`, so that `public/index.html` exists. Keep the `m.js` and `.assetsignore` files already there.

    npm install
    npm run prepare-site

This adds visitor tracking to each page and lists missing files or risky links. It edits the copies in `public/`, so keep your original zip.

## 2. Create the visitor database

    npx wrangler login
    npx wrangler d1 create scarradio-metrics

If it offers to add the binding for you, say no. Copy the `database_id` it prints into `wrangler.jsonc`, replacing `PASTE_DATABASE_ID_HERE`. Then:

    npm run db:setup

## 3. Deploy to a test address

    npm run deploy

Open the `workers.dev` address it prints. Check images, the player, the schedule and the pop-up player. The live site is still on GoDaddy. `/metrics` should say it is locked.

## 4. Move the domain
Before you start: find out where `libretime` points, and where the email is hosted.

1. In Cloudflare, add `thescarradio.com` on the Free plan.
2. Compare every DNS record with GoDaddy's Zone Editor: MX, SPF, DKIM, DMARC, `libretime`, `mail` and any others. Add what is missing. Set `libretime` and mail records to "DNS only".
3. If DNSSEC is on at GoDaddy, turn it off first.
4. At GoDaddy, change the nameservers to the two Cloudflare gives you. The site keeps running from GoDaddy at this point.
5. When Cloudflare shows the domain as active, open the `thescarradio` Worker > Settings > Domains & Routes and add `thescarradio.com` and `www.thescarradio.com` as custom domains. If it reports a clash, delete only the old A/CNAME record for that exact name, then add it again.

Undo: remove the custom domains and put the old A/CNAME records back.

## 5. Unlock /metrics for yourself
1. In Cloudflare, open Zero Trust and choose a team name (Free plan).
2. Access controls > Applications > add a self-hosted application for `thescarradio.com`, path `metrics`. Add `www.thescarradio.com`, path `metrics` too.
3. Add an Allow policy with only your email address.
4. Copy the Application Audience (AUD) tag from the application's additional settings.
5. In `wrangler.jsonc`, set `TEAM_DOMAIN` to `yourteam.cloudflareaccess.com` and `POLICY_AUD` to the tag. Run `npm run deploy`.

Open `https://thescarradio.com/metrics` and log in.

## 6. Cancel GoDaddy hosting last
Wait a week with the site, "now playing" and email all working. Save any old emails and AWStats reports. Cancel the hosting only and keep the domain registration.

## What is stored
Time, page, referring site, country, region, city, device type and a scrambled visitor ID that changes daily. No cookies, and no IP addresses are saved. Visits are deleted after 395 days (`RETENTION_DAYS`). Mention this in your privacy notice.
