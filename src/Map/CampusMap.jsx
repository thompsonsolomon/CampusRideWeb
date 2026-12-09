
import { useEffect, useRef, useState } from "react";

let googleMapsPromise = null;

function loadGoogleMaps() {
  if (window.google?.maps) {
    return Promise.resolve(window.google.maps);
  }

  if (googleMapsPromise) return googleMapsPromise;

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return Promise.reject(
      new Error("Google Maps API key is missing from your .env file.")
    );
  }

  googleMapsPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&v=weekly`;
    script.async = true;
    script.defer = true;

    script.onload = () => resolve(window.google.maps);

    script.onerror = () => {
      googleMapsPromise = null;
      reject(new Error("Google Maps failed to load."));
    };

    document.head.appendChild(script);
  });

  return googleMapsPromise;
}

export default function CampusMap({
  center = { lat: 7.8, lng: 5.2 },
  zoom = 16,
  height = "500px",
  className = "",
}) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function initializeMap() {
      try {
        const maps = await loadGoogleMaps();

        if (!isMounted || !mapRef.current) return;

        mapInstance.current = new maps.Map(mapRef.current, {
          center,
          zoom,
          mapTypeId: maps.MapTypeId.HYBRID,

          mapTypeControl: true,
          mapTypeControlOptions: {
            style: maps.MapTypeControlStyle.HORIZONTAL_BAR,
            position: maps.ControlPosition.TOP_RIGHT,
          },

          zoomControl: true,
          streetViewControl: false,
          fullscreenControl: true,

          gestureHandling: "greedy",
          clickableIcons: true,
        });

        setLoading(false);
      } catch (err) {
        console.error("Campus Ride Map Error:", err);

        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    initializeMap();

    return () => {
      isMounted = false;
      mapInstance.current = null;
    };
  }, []);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl ${className}`}
      style={{ height, minHeight: "300px" }}
    >
      <div
        ref={mapRef}
        className="w-full h-full"
      />

      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          Loading map...
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 p-5 text-center">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}
