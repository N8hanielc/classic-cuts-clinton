# Classic Cuts Barbershop

Static site for Classic Cuts, 7934 Old Branch Ave, Clinton, MD. No build step — deploys as-is on Vercel.

- `index.html` — all markup, styles and script
- `img/` — photos (swap in originals from the shop when available)

## Google reviews
`api/reviews.js` pulls live reviews from the Places API (New). Set `GOOGLE_MAPS_API_KEY` in Vercel env vars (optional: `GOOGLE_PLACE_ID`). Responses are cached 12h at the edge. Without a key the section shows a "See all reviews on Google" link only.
