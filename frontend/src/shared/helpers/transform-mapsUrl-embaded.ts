export function toGoogleMapsEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);

    // ✅ Déjà une URL embed
    if (u.pathname.includes('/maps/embed')) return url;

    // ✅ Format /maps/search/?api=1&query=lat,lng  ← ton cas
    const query = u.searchParams.get('query');
    if (query) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
    }

    // ✅ Format /@lat,lng,zoom
    const coordsMatch = u.pathname.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coordsMatch) {
      const [, lat, lng] = coordsMatch;
      return `https://maps.google.com/maps?q=${lat},${lng}&output=embed`;
    }

    // ✅ Format ?q=...
    const q = u.searchParams.get('q');
    if (q) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
    }

    // ✅ Format /place/NomEndroit/
    const placeMatch = u.pathname.match(/\/place\/([^/]+)/);
    if (placeMatch) {
      const place = decodeURIComponent(placeMatch[1]).replace(/\+/g, ' ');
      return `https://maps.google.com/maps?q=${encodeURIComponent(place)}&output=embed`;
    }

    return null;
  } catch {
    return null;
  }
}
