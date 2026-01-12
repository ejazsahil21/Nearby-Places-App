export async function fetchNearbyPlaces(lat, lng, query = "restaurant") {
  const url =
    `https://nominatim.openstreetmap.org/search?` +
    `q=${query}&format=json&limit=20&` +
    `viewbox=${lng-0.03},${lat+0.03},${lng+0.03},${lat-0.03}&bounded=1`;

  const res = await fetch(url, {
    headers: { "User-Agent": "NearbyPlacesApp (learning project)" }
  });

  return await res.json();
}
