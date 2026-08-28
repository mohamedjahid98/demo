# TS-Invitation

A single-page digital Nikah wedding invitation built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Features

- Ornate opening gate with animated doors
- Scroll-snap sections with fade-in animations
- Arabic welcome content and hadith carousel
- Scratch-to-reveal wedding date card with confetti
- Live countdown timer
- Program timeline, venue with Google Maps, transportation info
- Fully data-driven via `src/config/wedding.ts`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

Edit **`src/config/wedding.ts`** to update:

- Couple names, wedding date, time, welcome message
- Venues (name, address, map URLs)
- Timeline and pre-wedding events
- Transportation contact details

Replace assets:

- **`public/invitation-card.png`** → invitation card image
- **`public/audio/`** → optional audio assets

Translations are in **`src/i18n/en.ts`**.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- canvas-confetti
- Lucide React icons

## Build

```bash
npm run build
npm start
```
