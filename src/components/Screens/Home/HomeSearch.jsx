
import { useEffect, useRef, useState } from "react";
import SearchIcon from "../../../assets/icons/search.png";
import { Search } from "lucide-react";

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

let googlePlacesPromise = null;

const loadGooglePlaces = () => {
  if (window.google?.maps?.importLibrary) {
    return window.google.maps.importLibrary("places");
  }

  if (googlePlacesPromise) return googlePlacesPromise;

  googlePlacesPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector(
      'script[data-google-maps="true"]'
    );

    if (existingScript) {
      existingScript.addEventListener("load", async () => {
        try {
          resolve(await window.google.maps.importLibrary("places"));
        } catch (error) {
          reject(error);
        }
      }, { once: true });

      existingScript.addEventListener(
        "error",
        () => reject(new Error("Google Maps failed to load.")),
        { once: true }
      );

      return;
    }

    const script = document.createElement("script");

    script.dataset.googleMaps = "true";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&v=weekly&loading=async`;
    script.async = true;

    script.onload = async () => {
      try {
        resolve(await window.google.maps.importLibrary("places"));
      } catch (error) {
        reject(error);
      }
    };

    script.onerror = () => {
      reject(new Error("Unable to load Google Maps."));
    };

    document.head.appendChild(script);
  });

  return googlePlacesPromise;
};

export default function HomeSearch({ onDestinationSelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [error, setError] = useState("");

  const sessionToken = useRef(null);
  const requestId = useRef(0);

  // Load Google Places
  useEffect(() => {
    if (!GOOGLE_MAPS_API_KEY) {
      setError("Google Maps API key is not configured.");
      return;
    }

    loadGooglePlaces()
      .then(({ AutocompleteSessionToken }) => {
        sessionToken.current = new AutocompleteSessionToken();
      })
      .catch(() => {
        setError("Unable to load location services.");
      });
  }, []);

  // Search for destination suggestions
  useEffect(() => {
    const searchPlaces = async () => {
      if (query.trim().length < 3 || selectedDestination) {
        setSuggestions([]);
        setLoading(false);
        return;
      }

      if (!GOOGLE_MAPS_API_KEY || !window.google?.maps?.importLibrary) {
        return;
      }

      const currentRequest = ++requestId.current;

      try {
        setLoading(true);
        setError("");

        const { AutocompleteSuggestion } =
          await window.google.maps.importLibrary("places");

        if (!sessionToken.current) {
          const { AutocompleteSessionToken } =
            await window.google.maps.importLibrary("places");

          sessionToken.current = new AutocompleteSessionToken();
        }

        const response =
          await AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: query.trim(),
            sessionToken: sessionToken.current,
            includedRegionCodes: ["ng"],
          });

        if (currentRequest !== requestId.current) return;

        setSuggestions(
          response.suggestions
            .filter((item) => item.placePrediction)
            .slice(0, 5)
        );
      } catch (err) {
        if (currentRequest === requestId.current) {
          setError("Couldn't find locations. Please try again.");
        }
      } finally {
        if (currentRequest === requestId.current) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(searchPlaces, 350);

    return () => clearTimeout(timer);
  }, [query, selectedDestination]);

  // Select a destination
  const handleSelectDestination = async (suggestion) => {
    try {
      setLoading(true);
      setError("");

      const place = suggestion.placePrediction.toPlace();

      await place.fetchFields({
        fields: ["displayName", "formattedAddress", "location"],
      });

      const destination = {
        name: place.displayName,
        address: place.formattedAddress,
        latitude: place.location?.lat(),
        longitude: place.location?.lng(),
      };

      setQuery(destination.address || destination.name);
      setSelectedDestination(destination);
      setSuggestions([]);

      sessionToken.current = null;

      onDestinationSelect?.(destination);
    } catch (err) {
      setError("Unable to select this location. Try another one.");
    } finally {
      setLoading(false);
    }
  };

  // Clear search
  const handleClear = () => {
    requestId.current++;
    setQuery("");
    setSuggestions([]);
    setSelectedDestination(null);
    setError("");
    sessionToken.current = null;
  };

  // Manual search submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedDestination) {
      onDestinationSelect?.(selectedDestination);
      return;
    }

    if (query.trim()) {
      setError("Please select a destination from the suggestions.");
    }
  };

  return (
    <div className="w-full px-5 relative z-30">
      <form
        onSubmit={handleSubmit}
        className="w-full bg-[#F3E9FA] rounded-2xl border border-[#E8DFE9] shadow-sm flex items-center gap-3 pl-4   focus-within:border-[#7A3A7D] focus-within:ring-4 focus-within:ring-[#7A3A7D]/10 transition-all"
      >
        <Search className="text-[#241C26]" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedDestination(null);
            setError("");
          }}
          placeholder="Where do you want to go?"
          autoComplete="off"
          className="flex-1 min-w-0 py-2.5 bg-transparent outline-none text-sm text-[#241C26] placeholder:text-gray-400"
        />

        {loading && (
          <div className="w-5 h-5 border-2 border-[#E8DFE9] border-t-[#4A0E4E] rounded-full animate-spin" />
        )}

        {query && !loading && (
          <button
            type="button"
            onClick={handleClear}
            className="text-gray-400 hover:text-[#4A0E4E] text-xl"
            aria-label="Clear search"
          >
            ×
          </button>
        )}

        {/* <button
          type="submit"
          disabled={!query.trim() || loading}
          className="bg-[#4A0E4E] text-white text-xs font-semibold px-4 py-2.5 rounded-2xl disabled:opacity-40 hover:bg-[#7A3A7D] transition"
        >
          Search
        </button> */}
      </form>

      {/* Destination suggestions */}
      {suggestions.length > 0 && (
        <div className="absolute left-5 right-5 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {suggestions.map((suggestion, index) => {
            const prediction = suggestion.placePrediction;

            return (
              <button
                type="button"
                key={prediction.placeId || index}
                onClick={() => handleSelectDestination(suggestion)}
                className="w-full flex items-center gap-3 px-4 py-4 text-left hover:bg-[#FAF5FB] border-b border-gray-100 last:border-none transition"
              >
                <div className="w-9 h-9 rounded-full bg-[#F5ECF6] flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4A0E4E"
                    strokeWidth="1.8"
                    className="w-4 h-4"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#241C26] truncate">
                    {prediction.mainText?.text ||
                      prediction.text.toString()}
                  </p>

                  <p className="text-xs text-gray-400 truncate mt-1">
                    {prediction.secondaryText?.text || ""}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Error feedback */}
      {error && (
        <p className="text-xs text-red-500 mt-2 px-2">
          {error}
        </p>
      )}

      {/* Selected destination */}
      {selectedDestination && (
        <p className="text-xs text-[#4A0E4E] font-medium mt-2 px-2">
          <span className="mr-1">✓</span>
          Destination selected
        </p>
      )}
    </div>
  );
}
