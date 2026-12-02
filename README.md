# Classic Cuts Barbershop

Website for Classic Cuts, a barbershop in Clinton, MD that has served its community for over 20 years. Built as a client project for Lamont Digital.

**Live:** [classic-cuts-clinton.vercel.app](https://classic-cuts-clinton.vercel.app)

## Features

- Mobile-first layout with a one-screen hero, live "open now" status and a fixed bottom nav
- Services, team, gallery and contact sections, with tap-to-call booking
- Live Google reviews pulled from the Places API through a serverless function, cached at the edge for 12 hours
- Self-hosted display font and optimized images

## Stack

HTML · CSS · JavaScript · Vercel serverless functions · Google Places API

## Setup

Set `GOOGLE_MAPS_API_KEY` (and optionally `GOOGLE_PLACE_ID`) in Vercel. Without a key, the reviews section links to Google instead.
