# Fasal Doctor (फसल डॉक्टर)

A photo-based crop doctor for Bihar farmers. Take a picture of a sick leaf, get the likely disease or pest and simple, cheap steps to fix it. Built for basic Android phones and weak internet.

Built for PromptWars x Quad Patna, AgriTech Bihar. Crop cycle stage: **Growing, pests and disease**.

## Problem

A farmer in Bihar who sees spots, curling or holes on a leaf often has no one to ask. The nearest agriculture officer is far, the shop owner may sell the wrong spray, and waiting a week can lose the crop. Phones are basic, data is patchy, and many farmers prefer Hindi.

## Solution

Open the link, tap one big button, take a photo of the leaf. In a few seconds the app shows:

- the crop and the likely problem, with how sure it is
- a risk level (low, medium, high)
- 3 to 5 short steps, cheapest and local options first (neem oil, removing infected leaves, spacing, water control), a named spray with dose only when really needed
- a safety line and when to call the Kisan Call Centre (1800-180-1551) or the nearest Krishi Vigyan Kendra

If the photo is not a plant or is too unclear, the app says so and asks for a better photo instead of guessing. English and Hindi, one tap to switch.

## How it works

1. The phone shrinks the photo to about 1000 px JPEG (small upload, works on 2G/3G).
2. The browser sends it to our `/api/diagnose` endpoint.
3. The server adds a farmer-friendly prompt and calls the Google Gemini vision model, asking for strict JSON.
4. The app renders the JSON as big, plain cards.

The Gemini API key lives only on the server as the `GEMINI_API_KEY` environment variable. It is never in the browser code or this repo.

## Offline and weak network behavior

- It is a PWA. A service worker caches the app shell, so it opens with no internet after the first visit and can be added to the home screen.
- If there is no network (or the request fails or times out), the photo is saved in the phone's IndexedDB queue and the screen says so in plain words.
- When the network returns (the `online` event, or a retry timer), queued photos are sent automatically and the answer appears.
- A banner tells the farmer when they are offline.

## Tech

- Frontend: plain HTML, CSS and JavaScript (no framework, about 15 KB), service worker, IndexedDB, canvas for image shrinking
- Backend: Node.js, no dependencies (`http` and built-in `fetch`)
- AI: Google Gemini (`gemini-2.5-flash`, configurable with `GEMINI_MODEL`) vision with JSON output
- Hosting: Render free tier

## Run locally

```
GEMINI_API_KEY=your_key node server.js
# open http://localhost:3000
```

## Limits (honest)

This is guidance from an AI model, not a lab test. Low confidence answers are labelled. For heavy damage the app tells the farmer to contact an expert. Next steps: more Bihar crops tuned prompts (paddy, wheat, maize, litchi, makhana), voice answers in Hindi, SMS or WhatsApp delivery, and a local pesticide dose database checked by agriculture officers.
