# Atomic Funnels — Google Ads Split-Test Library

Production-ready Google Ads creative library for Atomic Funnels. Built on the
common-denominators-of-success SOP synthesized from a 12-agent research swarm
of Acquisition.com / Tony Robbins / Cole Gordon / HubSpot ads + Google
Performance Max + Demand Gen best-practice.

## What it is

A browser-based creative library that renders ad variants live in iframes
from a tiny `data.js` + 7 archetype templates:

| Archetype          | Function                                                    |
|--------------------|-------------------------------------------------------------|
| Founder Authority  | Face + big proof number + outcome tagline (workhorse)       |
| Award Hero Copy    | 2CCX / 2CC / #1-Rated credibility copy                      |
| Client Result Card | Face + specific outcome (#1 rated, 82 calls, $55K / sale)   |
| Reputation Defense | "BUT…" mid-sentence skeptic-objection captions              |
| Before / After     | Funnel-rebuild outcome stat panels with yellow arrow        |
| Strategy Session   | Free High-Ticket Funnel Strategy Session (application-gated) |
| UGC Caption        | Hormozi-formula mid-sentence captions, native-organic look  |

Library spans **24 headshot variants × 7 archetypes × 4 image ratios** =
~672 ad slot capacity for A/B/n testing in Google Ads Performance Max /
Demand Gen.

## High-resolution JPEG export

Two paths to download:

1. **Per-ad** — click the `↓ JPEG` button on any card. Captures at 2× DPR
   (2400×1256 for 1.91:1) at 95% JPEG quality. Filename:
   `{archetype}-{headshot}-{idx}.jpg`.
2. **Bulk** — click `↓ Download All as ZIP` in the filter bar. Iterates every
   active ratio (1.91:1 · 1:1 · 4:5 · 9:16), captures every visible variant,
   and packages into a ZIP organized by:
   ```
   atomic-funnels-ads-YYYY-MM-DD.zip
   ├── 1200x628/founder-authority/founder-authority-6a0d5ad6-00.jpg
   ├── 600x600/founder-authority/...
   ├── 960x1200/...
   └── 1080x1920/...
   ```

Use the **Headshots** filter (First 6 / First 12 / All 24) and **Archetype**
filter to narrow before bulk-exporting.

## Local run

```bash
pip install -r requirements.txt
PORT=8106 python server.py
# → http://localhost:8106
```

Or pure static:
```bash
cd v4 && python3 -m http.server 8106
```

## Railway deploy

1. Push to GitHub.
2. New Railway project → Deploy from GitHub repo → select this repo.
3. Railway auto-detects via `railway.json` + `Procfile`. No env vars required.
4. Railway assigns a public URL like
   `https://atomic-ads-production-XXXX.up.railway.app/` —
   share that with the Google Ads team.

## File layout

```
atomic-ads/
├── server.py            # Flask app serving v4/
├── requirements.txt
├── Procfile             # gunicorn entrypoint for Railway
├── railway.json         # Railway deploy config
├── runtime.txt          # Python pin
└── v4/
    ├── index.html       # gallery UI + download buttons
    ├── data.js          # headshots, case studies, proof numbers, taglines, brand colors
    ├── download.js      # html2canvas + JSZip per-ad and bulk export
    ├── shared.css       # brand tokens + archetype primitives
    ├── award.js         # 2CCX / 2CC SVG plaque renderer
    ├── templates/       # 7 archetype templates (URL-param driven)
    └── headshots/       # 24 headshot variants
```

## Brand tokens

| Token  | Hex        | Use                                            |
|--------|------------|------------------------------------------------|
| bg     | `#09071A`  | Page background                                |
| panel  | `#16123A`  | Card / panel base                              |
| purple | `#8B5CF6`  | Gradient start                                 |
| teal   | `#06B6D4`  | Gradient end · accent rules                    |
| white  | `#FFFFFF`  | Headline / brand chip                          |
| muted  | `#7A7FA8`  | Captions · sublabels                           |
| gold   | `#C9A84C`  | 2CCX / award accents                           |
| yellow | `#FBBF24`  | Before / After arrow                           |
| grad1  | `linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)` | Display numbers, primary CTA |

All ad copy is **outcome-focused** (qualify leads · automate lead-gen ·
automate course sales · high-ticket specialists) and **qualifier-loaded**
(Top 1% · globally ranked · 320/320 5-star reviews · 2CCX winner · #1 Rated
of 18,000,000+ accounts).
