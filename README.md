# Fasal Saathi (फसल साथी)

An AI farming companion for Bihar farmers, built for **PromptWars x Quad Patna, AgriTech Bihar**. It covers the whole crop cycle in a thin, working form: what to grow, a week-by-week guide, a crop photo doctor, and a board to sell together. Mobile-first, big buttons, English and Hindi, works on weak internet.

## The problem

A farmer in Bihar makes hundreds of decisions with incomplete information: what to grow beyond rice and wheat, what to do this week, what is wrong with a leaf, and who will buy a small harvest at a fair price. Phones are basic, data is patchy, and advice is far away.

## What it does

| Part | What the farmer gets |
|---|---|
| **Crops** | Fill a short land form (district, land size, soil, water, budget). Gemini suggests 3 alternative crops with season, soil and climate, investment, planting material, water, duration, yield, markets, risks, and a revenue and profit range. A comparison table sits under the cards. Every figure is labelled an estimate. |
| **My Crops** | Pick a crop and planting date. Gemini writes a crop-specific 12-week plan: stage, what is happening, tasks with tick boxes, irrigation, nutrients, pests to watch, precautions, next week. Dashboard shows crop day, current week and stage, done and pending tasks, expected harvest window. Several crops can be tracked. |
| **Doctor** | Photo of a leaf gives possible causes with likelihood, safe first steps, and a plain statement of uncertainty. It never claims a confirmed diagnosis and points to the KVK or Kisan Call Centre (1800-180-1551). |
| **Market** | Farmers add produce (crop, kg, grade, harvest date). Buyers add a requirement. The server pools supply across districts, applies the quality grade, and shows if the order can be filled or how many kg are short. The planned logistics steps are listed. |
| **Updates** | Real 5 day weather for a district (Open-Meteo) and links to official sources (AGMARKNET, e-NAM, IMD, ICAR, data.gov.in). |

## Honesty rules in the product

- Estimates are labelled as estimates. No guaranteed profit.
- Government schemes: the AI is told not to invent any, and the app tells the farmer to confirm with the district agriculture office.
- The market board seed rows are marked **DEMO**. They are samples, not real people or prices.
- Live mandi prices, scheme feeds and disease alerts are **not connected** and the app says so. Nothing is faked.

## Offline and weak network

- PWA with a service worker: the app opens with no internet after the first visit and can be added to the home screen.
- Crops and task ticks are stored on the phone (localStorage).
- Crop Doctor shrinks photos to about 1000 px JPEG. If the network is down or the request fails, the photo is saved in IndexedDB and sent automatically when the phone is back online.

## How it works

Browser (vanilla JS) calls a small Node server. The server holds the `GEMINI_API_KEY` environment variable, adds a Bihar-specific prompt with strict JSON output, calls Gemini, and returns JSON. The key is never in the browser or this repo.

Endpoints: `POST /api/recommend`, `POST /api/guide`, `POST /api/diagnose`, `POST /api/supply`, `POST /api/buyer`, `GET /api/market`, `GET /api/weather`.

## Tech

Plain HTML, CSS and JavaScript, service worker, IndexedDB. Node.js with no dependencies. Google Gemini (`gemini-3.5-flash-lite`, set with `GEMINI_MODEL`). Open-Meteo for weather. Render free tier for hosting.

## Run locally

```
GEMINI_API_KEY=your_key node server.js
```
Open http://localhost:3000

## Implemented vs pending

Implemented now:
- Farmer land form and AI crop recommendations with all 13 requested fields (schemes shown only as "check with the district office")
- Crop comparison table
- Weekly crop-specific guide, tick-off tasks, progress dashboard, multiple crops, "due now" week highlight
- Crop Doctor with uncertainty and safety wording, offline photo queue
- Farmer supply and buyer requirement entry, grade-aware matching, combined quantity across districts, planned logistics steps
- Weather for a district; official source links
- English and Hindi

Pending (not built, not claimed):
- Accounts and login, separate farmer, buyer, collection-centre and admin roles (this version has one open board, in-memory, resets on restart)
- Live AGMARKNET and e-NAM prices, scheme and subsidy feed, news and research feeds, district and crop personalized alerts
- Push, SMS or WhatsApp reminders
- Collection centre, inspection, grading, packaging, storage, transport and delivery tracking, payment and transaction records
- Real farmer records database, multiple fields per farmer
- Export module (buyer discovery, quality rules, APEDA, phytosanitary). Export compliance would never be automated.
- Verified agronomy review of AI guides by KVK or university experts before real use

## Limits

AI guidance is not a lab test or official advice. Always confirm costs, doses and schemes with the local KVK or agriculture officer.
