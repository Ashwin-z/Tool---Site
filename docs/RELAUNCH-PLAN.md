# ToolMint relaunch — November 2026

## Why the old site earned nothing

- 79 generic tools (PDF, image, word counter, games) competing with iLovePDF, Smallpdf and Adobe.
  Average Google position: 47 (page 5). 17 clicks in 6 months.
- 81 blog posts published in ~4 weeks. Google crawled most pages and chose not to index them
  (105 "Crawled – currently not indexed").
- No clear topic, no monetization, and the most valuable pages (invoice, quote, receipt generators)
  were "Coming soon" redirects.
- The hosting is a Windows VPS. A Windows licence is a paid add-on, and the site no longer needs Windows.

## What changed

**New concept:** ToolMint is now a *free invoice, quote & receipt generator for freelancers and
small businesses*, with the PDF tools and business calculators that go with that paperwork.

People searching these terms are business owners who need to send something today, which makes
them a better audience than people looking for a word counter. Each tool also
produces a document with a "Made with ToolMint" footer that goes to a client, so every invoice
sent is a small advert (users can switch it off).

| Area | Change |
|---|---|
| 11 generators | Invoice, quotation, estimate, receipt, proforma, credit note, purchase order, delivery note, tax invoice (VAT/GST), sales receipt, cash receipt. Live preview, PDF download, logo, colour, 28 currencies, tax/discount/shipping, deposits, saved business details, auto-numbering, quote → invoice → receipt conversion. All in the browser. |
| 18 invoice templates | `/invoice-templates/<profession>` — plumber, photographer, web developer, cleaner, tutor, etc. Each opens the generator pre-filled with real line items. Low-competition searches ("plumber invoice template"). |
| Services page | `/custom-tools` — sells custom calculators / quote tools for business websites ($79 / $199 / $399+). Linked from every generator. **This is the fastest money.** |
| Homepage & brand | Rewritten around invoices. New title, description, OG image text. |
| Navigation | Mega-menu no longer opens by default (it pushed every page's content ~540px down). "Invoices & Receipts" is the first category. |
| Pruning | 18 off-topic tools (games, stopwatch, BMI, converters…) and ~45 off-topic blog posts are now `noindex` and out of the sitemap. They still work; nothing was deleted. See `src/lib/index-policy.ts`. Sitemap went from 176 to 139 URLs. |
| Ads | AdSense script + verification tag load using the publisher id already in `public/ads.txt`. Ad units appear once slot ids are set (see env vars). |
| Structured data | FAQPage, HowTo, WebApplication, ItemList, Service schema on the new pages. |

## Deploy (do this first)

### 1. Move to a Linux VPS (saves most of the 9,000 PKR/month)

The site no longer needs Windows. On Contabo, Windows is a paid add-on on top of the VPS price.
A Linux Cloud VPS 10 costs a few euros a month. Either reinstall your current server with
Ubuntu 24.04 or order a new Linux VPS and cancel the Windows one after the move.

### 2. Set up the server (Ubuntu 24.04)

**Easiest:** copy `scripts/server-setup.sh` to the server and run it as root. It does everything below plus the SoftEther VPN, firewall and swap. Later deploys: `bash /srv/toolmint/scripts/server-update.sh`.

Manual steps, for reference:

```bash
# as root
apt update && apt -y upgrade
apt -y install git caddy chromium-browser
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt -y install nodejs
npm i -g pm2

# app
git clone https://github.com/Ashwin-z/Tool---Site.git /srv/toolmint
cd /srv/toolmint
nano .env.production            # paste the variables below
npm ci
npm run build
pm2 start npm --name toolmint -- start -- -p 3001
pm2 save && pm2 startup          # run the command it prints
```

`/etc/caddy/Caddyfile` (Caddy gets the HTTPS certificate automatically):

```
www.toolmint.tools {
	redir https://toolmint.tools{uri} permanent
}

toolmint.tools {
	encode zstd gzip
	reverse_proxy 127.0.0.1:3001
}
```

```bash
systemctl reload caddy
```

Then point the DNS `A` records for `toolmint.tools` and `www` at the new server IP.

**Updating later:** `cd /srv/toolmint && git pull && npm ci && npm run build && pm2 restart toolmint`

If the repository is private, create a GitHub fine-grained token with read access to it and clone with
`https://<token>@github.com/Ashwin-z/Tool---Site.git`, or add a deploy key.

### 3. Environment variables (`.env.production`)

```
NODE_ENV=production
PORT=3001
CHROME_PATH=/usr/bin/chromium-browser

# Analytics — create a GA4 property and paste the G-… id. Without it you are blind.
NEXT_PUBLIC_GA_MEASUREMENT_ID=

# Ads — publisher id defaults to the one in public/ads.txt. Create two "Display" ad
# units in AdSense and paste their numeric slot ids here. Set CLIENT=off to disable ads.
# NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-6047516956320980
NEXT_PUBLIC_AD_SLOT_DOC=
NEXT_PUBLIC_AD_SLOT_CONTENT=

# Services page contact buttons — fill at least one, otherwise it falls back to /contact
NEXT_PUBLIC_HIRE_URL=            # your Fiverr gig or Upwork profile link
NEXT_PUBLIC_WHATSAPP=            # digits only, e.g. 923001234567
NEXT_PUBLIC_HIRE_EMAIL=          # an inbox that really receives mail
```

`NEXT_PUBLIC_*` values are baked in at build time — rebuild after changing them.

### 4. Tell Google

1. Search Console → Sitemaps → resubmit `https://toolmint.tools/sitemap.xml`.
2. URL Inspection → "Request indexing" for: `/`, `/tools/invoice-generator`,
   `/tools/quotation-generator`, `/tools/receipt-generator`, `/tools/business-documents`,
   `/invoice-templates`, and 5–6 template pages.
3. On the "Crawled – currently not indexed" report, click **Validate fix** after a week.

## Money plan — realistic, in order of speed

### Weeks 1–2: services (target: first $200–500)

The website alone will not make $1,000 in 2–3 months. New sites take 3–6+ months to rank.
Selling the skill that built it can.

1. **Create a Fiverr gig** (draft below) and an Upwork profile. Put the gig URL in
   `NEXT_PUBLIC_HIRE_URL` so `/custom-tools` has an "Order" button.
2. Send `/custom-tools` and the live invoice generator as your portfolio.
3. **Direct outreach, 10 a day:** find local businesses whose websites have no price calculator
   (solar, cleaning, movers, gyms, clinics, real estate). Send a 3-line message offering a calculator
   with a 30-second screen recording of one of your tools.

**Fiverr gig draft**

> **Title:** I will build a custom price calculator or instant quote form for your website
>
> Visitors who calculate their own price are ready to buy. I'll build a fast, mobile-friendly
> calculator for your site — price quote, ROI, savings, loan, area/material estimator, or a full
> instant-quote form that captures leads and sends them to your email or Google Sheet.
>
> Works on WordPress, Wix, Shopify, Webflow, Squarespace or plain HTML.
> See my live tools at toolmint.tools.
>
> **Basic $79** – 1 calculator, your branding, embed code, 3 days
> **Standard $199** – + lead capture (email/WhatsApp), results page with call-to-action, 5 days
> **Premium $399** – multi-step quote builder with your pricing rules + branded PDF quote, 7 days

### Months 1–3: traffic to the generators

- Share the invoice generator where freelancers ask for it: r/freelance, r/smallbusiness, Facebook
  freelancer groups in Pakistan/India/UAE, Indie Hackers, Product Hunt launch. Answer questions
  helpfully and link only when it fits.
- Add 2 new invoice templates a week (`src/lib/invoice-templates.ts`) for trades you can write about
  specifically. Quality over volume — this is exactly what went wrong with the old blog.
- Watch Search Console → Performance → Queries every week. Whatever starts getting impressions,
  build more around it.

### Month 3+: monetize the traffic

- AdSense on generator and template pages (already wired — just add slot ids).
- Optional "Pro" one-time purchase (saved client list, recurring invoices, remove footer) via
  Lemon Squeezy or Paddle once there are a few hundred users a day.

## Honest expectations

- Services: $200–1,000 in the first 2–3 months is realistic if you do outreach daily.
- Ads: near $0 until there is real traffic. 1,000 visits/month earns very little.
- SEO: expect the first meaningful Google traffic around month 3–6, if the pages get indexed.
