// Live Google reviews for Classic Cuts (Places API, New).
// Env vars (Vercel → Project → Settings → Environment Variables):
//   GOOGLE_MAPS_API_KEY  required — a key with "Places API (New)" enabled
//   GOOGLE_PLACE_ID      optional — skips the lookup if set
const QUERY = 'Classic Cuts Barber Shop, 7934 Old Branch Ave, Clinton, MD 20735';
const API = 'https://places.googleapis.com/v1';

async function findPlaceId(key) {
  const r = await fetch(`${API}/places:searchText`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'places.id,places.formattedAddress' },
    body: JSON.stringify({ textQuery: QUERY, maxResultCount: 3 }),
  });
  if (!r.ok) throw new Error(`searchText ${r.status}: ${await r.text()}`);
  const { places = [] } = await r.json();
  const hit = places.find(p => /7934 Old Branch/i.test(p.formattedAddress || '')) || places[0];
  if (!hit) throw new Error('place not found');
  return hit.id;
}

module.exports = async (req, res) => {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) { res.setHeader('Cache-Control', 'no-store'); return res.status(503).json({ error: 'GOOGLE_MAPS_API_KEY not set' }); }
  try {
    const id = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    const r = await fetch(`${API}/places/${id}`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews' },
    });
    if (!r.ok) throw new Error(`details ${r.status}: ${await r.text()}`);
    const p = await r.json();
    const reviews = (p.reviews || [])
      .filter(v => (v.text && v.text.text) || (v.originalText && v.originalText.text))
      .map(v => ({
        rating: v.rating,
        text: (v.text || v.originalText).text,
        when: v.relativePublishTimeDescription,
        author: (v.authorAttribution || {}).displayName || 'Google user',
        authorUrl: (v.authorAttribution || {}).uri || null,
        photo: (v.authorAttribution || {}).photoUri || null,
        url: v.googleMapsUri || null,
      }));
    // Cache at Vercel's edge for 12h so traffic doesn't run up the Places bill.
    res.setHeader('Cache-Control', 'public, s-maxage=43200, stale-while-revalidate=86400');
    return res.status(200).json({ rating: p.rating, count: p.userRatingCount, url: p.googleMapsUri, reviews });
  } catch (err) {
    console.error(err);
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    return res.status(502).json({ error: 'reviews unavailable' });
  }
};
