# Pinduoduo Prompt Giver

A tiny Next.js app that turns your English shopping vibe into **Simplified Chinese** keywords you can paste into Pinduoduo. It also shows an English translation underneath.

## What you get

- Marie Antoinette / cream / toile de jouy styling
- Inputs: women/men, clothing categories, home objects, inspo vibe/character, colors, materials, extra details
- Output: Chinese keywords (copy button) + English translation (copy button)
- Local history stored in your browser

## Tech

- Next.js App Router
- TailwindCSS
- Anthropic Messages API

## Setup locally

1. Install dependencies

```bash
npm install
```

2. Create `.env.local`

```bash
cp .env.example .env.local
```

Then paste your Anthropic key into `.env.local`.

3. Run

```bash
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import into Vercel.
3. In Vercel Project Settings, add Environment Variables:
   - `ANTHROPIC_API_KEY`
   - Optional: `ANTHROPIC_MODEL`

Deploy.

## Notes

- This app does not scrape Pinduoduo. It only helps generate search keywords.
- Trademarks belong to their owners.
