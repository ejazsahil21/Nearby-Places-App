import { useState, useEffect } from "react";
import MoodSelector from "./components/MoodSelector";
import useLocation from "./hooks/useLocation";
import { fetchNearbyPlaces } from "./services/placesApi";
import { calcDistance } from "./utils/distance";
import { getPlaceImage } from "./utils/placeImages";


export default function App() {
  const [mood, setMood] = useState(null);
  const { location, getLocation } = useLocation();
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);

  const moodQueryMap = {
    Work: "cafe",
    Date: "restaurant",
    "Quick Bite": "fast food",
    Budget: "street food",
  };

  const handleMoodSelect = (m) => {
    setMood(m);
    getLocation();
  };

  useEffect(() => {
    if (!location || !mood) return;

    const query = moodQueryMap[mood] || "restaurant";
    setLoading(true);

    fetchNearbyPlaces(location.lat, location.lng, query)
      .then((res) => {
        const withDistance = res.map((p) => ({
          ...p,
          distance: calcDistance(
            location.lat,
            location.lng,
            p.lat,
            p.lon
          ),
        }));

        withDistance.sort((a, b) => a.distance - b.distance);
        setPlaces(withDistance);
      })
      .catch(() => alert("Failed to fetch places"))
      .finally(() => setLoading(false));
  }, [location, mood]);

  return (
    <div className="app-container">

      {/* Mood selection page */}
      {!mood && <MoodSelector onSelect={handleMoodSelect} />}

      {/* Results page */}
      {mood && (
        <>
          <h2>Selected mood: {mood}</h2>

          {location && (
            <p className="location-text">
              📍 Lat: {location.lat} | Lng: {location.lng}
            </p>
          )}

          <h3 className="section-title">Nearby places</h3>

          {/* Loading animation */}
          {loading && (
            <div className="loader">
              <div className="spinner"></div>
              <p>Finding the best places near you…</p>
            </div>
          )}

          {/* Show results after loading */}
          {!loading &&
            places.map((p) => (
              <div className="place-card" key={p.place_id || p.osm_id}>
                
                <div className="place-name">
                  {p.display_name.split(",")[0]}
                </div>

                <div className="place-address">
                  {p.display_name}
                </div>

                <span className="badge">
                  {Math.round(p.distance)} m away
                </span>

                {/* Thumbnail preview (Unsplash fallback) */}
<img
  className="map-preview"
  src={getPlaceImage(p.display_name, p.address || "")}
  alt="place preview"
/>



                {/* Google Maps Button */}
                <a
                  className="map-btn"
                  href={`https://www.google.com/maps?q=${p.lat},${p.lon}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🌏 Open in Google Maps
                </a>
              </div>
            ))}
        </>
      )}
    </div>
  );
}
