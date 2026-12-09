import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  CircleDot,
  ArrowDownUp,
  Loader2,
  X,
  LocateFixed,
  Bookmark,
  Clock3,
  ChevronRight,
} from "lucide-react";

import { loadGoogleLibrary } from "../../../utils/googleMapsLoader";

function LocationInput({
  label,
  placeholder,
  value,
  onChange,
  icon,
  iconColor,
  externalSearch,
  onExternalSearchUsed,
}) {
  const [query, setQuery] = useState(value?.address || "");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sessionToken = useRef(null);
  const requestId = useRef(0);

  useEffect(() => {
    setQuery(value?.address || "");
  }, [value]);

  // Populate the search field from saved/recent shortcuts.
  useEffect(() => {
    if (!externalSearch) return;

    setQuery(externalSearch);
    setSuggestions([]);
    setError("");

    if (value) onChange(null);

    onExternalSearchUsed?.();
  }, [externalSearch]);

  // Google Places autocomplete.
  useEffect(() => {
    let active = true;

    async function searchPlaces() {
      if (query.trim().length < 3 || value) {
        setSuggestions([]);
        setLoading(false);
        return;
      }

      const currentRequest = ++requestId.current;

      try {
        setLoading(true);
        setError("");

        await loadGoogleLibrary("places");

        const {
          AutocompleteSuggestion,
          AutocompleteSessionToken,
        } = await window.google.maps.importLibrary("places");

        if (!sessionToken.current) {
          sessionToken.current = new AutocompleteSessionToken();
        }

        const response =
          await AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: query.trim(),
            sessionToken: sessionToken.current,
            includedRegionCodes: ["ng"],
          });

        if (!active || currentRequest !== requestId.current) return;

        setSuggestions(
          (response.suggestions || [])
            .filter((item) => item.placePrediction)
            .slice(0, 5)
        );
      } catch (err) {
        if (active && currentRequest === requestId.current) {
          setError("Unable to search locations. Please try again.");
        }
      } finally {
        if (active && currentRequest === requestId.current) {
          setLoading(false);
        }
      }
    }

    const timer = setTimeout(searchPlaces, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, value]);

  const handleSelect = async (suggestion) => {
    try {
      setLoading(true);
      setError("");

      const place = suggestion.placePrediction.toPlace();

      await place.fetchFields({
        fields: [
          "displayName",
          "formattedAddress",
          "location",
          "id",
        ],
      });

      const selectedLocation = {
        name: place.displayName,
        address: place.formattedAddress,
        latitude: place.location?.lat(),
        longitude: place.location?.lng(),
        placeId: place.id,
      };

      if (
        selectedLocation.latitude == null ||
        selectedLocation.longitude == null
      ) {
        throw new Error("Location coordinates unavailable.");
      }

      requestId.current++;
      setQuery(
        selectedLocation.address || selectedLocation.name
      );
      setSuggestions([]);
      sessionToken.current = null;

      onChange(selectedLocation);
    } catch (err) {
      setError("Unable to select this location. Try another.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (event) => {
    const nextValue = event.target.value;

    requestId.current++;
    setQuery(nextValue);
    setSuggestions([]);
    setError("");
    sessionToken.current = null;

    if (value) onChange(null);
  };

  const handleClear = () => {
    requestId.current++;
    setQuery("");
    setSuggestions([]);
    setError("");
    sessionToken.current = null;
    onChange(null);
  };

  return (
    <div className="relative">
      <label className="block text-xs font-semibold text-gray-500 mb-2">
        {label}
      </label>

      <div className="flex items-center gap-3 bg-[#F8F4FA] border border-[#EAE1ED] rounded-xl px-3 focus-within:border-[#7A3A7D] focus-within:ring-2 focus-within:ring-[#4A0E4E]/5 transition">
        <span className={`${iconColor} shrink-0`}>
          {icon}
        </span>

        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full min-w-0 py-3.5 bg-transparent outline-none text-sm text-[#241C26] placeholder:text-gray-400"
        />

        {loading && (
          <Loader2
            size={17}
            className="text-[#4A0E4E] animate-spin shrink-0"
          />
        )}

        {query && !loading && (
          <button
            type="button"
            onClick={handleClear}
            className="text-gray-400 hover:text-[#4A0E4E]"
            aria-label={`Clear ${label}`}
          >
            <X size={17} />
          </button>
        )}
      </div>

      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-gray-100 shadow-xl overflow-hidden z-[60]">
          {suggestions.map((suggestion, index) => {
            const prediction = suggestion.placePrediction;

            return (
              <button
                key={prediction.placeId || index}
                type="button"
                onClick={() => handleSelect(suggestion)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-[#FAF5FB] border-b border-gray-100 last:border-0 transition"
              >
                <div className="w-9 h-9 rounded-full bg-[#F3E9FA] flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-[#4A0E4E]" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#241C26] truncate">
                    {prediction.mainText?.text ||
                      prediction.text.toString()}
                  </p>

                  <p className="text-xs text-gray-400 truncate mt-1">
                    {prediction.secondaryText?.text || ""}
                  </p>
                </div>

                <ChevronRight
                  size={15}
                  className="text-gray-400 shrink-0"
                />
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-500 mt-2">{error}</p>
      )}

      {value && (
        <div className="flex items-center gap-1.5 mt-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <p className="text-xs text-green-700">
            Location selected
          </p>
        </div>
      )}
    </div>
  );
}

export default function LocationSelector({
  pickup,
  destination,
  setPickup,
  setDestination,
}) {
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [destinationSearch, setDestinationSearch] = useState("");

  // Demo shortcuts. Selecting one fills the destination search field;
  // the user must still select a real Places result.
  const savedDestinations = [
    { name: "Main Gate", icon: "gate" },
    { name: "My Hostel", icon: "home" },
    { name: "Faculty", icon: "school" },
  ];

  const recentDestinations = [
    "Management Sciences Building",
    "University Main Gate",
  ];

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(
        "Your browser does not support location services."
      );
      return;
    }

    setLocating(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const selectedLocation = {
          name: "My current location",
          address: "Current location",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          source: "gps",
        };

        setPickup(selectedLocation);
        setLocating(false);
      },
      (error) => {
        let message = "Unable to get your location. Please try again.";

        if (error.code === error.PERMISSION_DENIED) {
          message =
            "Location permission was denied. You can search for your pickup instead.";
        } else if (error.code === error.TIMEOUT) {
          message =
            "Location request timed out. Please try again.";
        }

        setLocationError(message);
        setLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );
  };

  const swapLocations = () => {
    setPickup(destination);
    setDestination(pickup);
  };

  const chooseDestinationShortcut = (value) => {
    setDestination(null);
    setDestinationSearch(value);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#EEE8F0] p-4 sm:p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <h2 className="text-base font-bold text-[#241C26]">
            Where are you going?
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            Set your pickup and destination.
          </p>
        </div>

        <div className="w-9 h-9 rounded-xl bg-[#F3E9FA] flex items-center justify-center">
          <MapPin size={18} className="text-[#4A0E4E]" />
        </div>
      </div>

      {/* Location fields */}
      <div className="relative space-y-5">
        <div className="absolute left-[9px] top-10 bottom-10 border-l-2 border-dashed border-[#D9C9DF]" />

        {/* Pickup */}
        <div className="relative">
          <LocationInput
            label="PICKUP LOCATION"
            placeholder="Search for your pickup point"
            value={pickup}
            onChange={setPickup}
            icon={<CircleDot size={19} />}
            iconColor="text-[#4A0E4E]"
          />

          <button
            type="button"
            onClick={useCurrentLocation}
            disabled={locating}
            className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#4A0E4E] hover:text-[#7A3A7D] disabled:opacity-60 transition"
          >
            {locating ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <LocateFixed size={15} />
            )}

            {locating
              ? "Finding your location..."
              : "Use my current location"}
          </button>

          {locationError && (
            <p className="text-xs text-red-500 mt-2 leading-relaxed">
              {locationError}
            </p>
          )}
        </div>

        {/* Swap */}
        <div className="flex justify-end -my-2 relative z-10">
          <button
            type="button"
            onClick={swapLocations}
            disabled={!pickup && !destination}
            className="flex items-center gap-2 text-xs font-semibold text-[#4A0E4E] bg-white border border-[#EAE1ED] rounded-full px-3 py-2 hover:bg-[#F8F4FA] disabled:opacity-40 transition"
          >
            <ArrowDownUp size={14} />
            Swap locations
          </button>
        </div>

        {/* Destination */}
        <div className="relative">
          <LocationInput
            label="DESTINATION"
            placeholder="Where do you want to go?"
            value={destination}
            onChange={setDestination}
            icon={<MapPin size={19} />}
            iconColor="text-[#7A3A7D]"
            externalSearch={destinationSearch}
            onExternalSearchUsed={() => setDestinationSearch("")}
          />
        </div>
      </div>

      {/* Saved destinations */}
      <div className="border-t border-gray-100 mt-6 pt-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Bookmark size={15} className="text-[#7A3A7D]" />
            <h3 className="text-sm font-semibold text-[#241C26]">
              Saved destinations
            </h3>
          </div>

          <span className="text-[10px] text-gray-400">
            Demo shortcuts
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {savedDestinations.map((place) => (
            <button
              key={place.name}
              type="button"
              onClick={() =>
                chooseDestinationShortcut(place.name)
              }
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F8F4FA] border border-[#EEE8F0] hover:border-[#C9B1D0] hover:bg-[#F3E9FA] transition"
            >
              <MapPin size={13} className="text-[#4A0E4E]" />
              <span className="text-xs font-medium text-[#4A0E4E]">
                {place.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent destinations */}
      <div className="mt-5">
        <div className="flex items-center gap-2 mb-3">
          <Clock3 size={15} className="text-gray-400" />
          <h3 className="text-sm font-semibold text-[#241C26]">
            Recent destinations
          </h3>
        </div>

        <div className="space-y-1">
          {recentDestinations.map((place) => (
            <button
              key={place}
              type="button"
              onClick={() => chooseDestinationShortcut(place)}
              className="w-full flex items-center gap-3 px-2 py-2.5 rounded-xl text-left hover:bg-[#FAF7FB] transition"
            >
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                <Clock3 size={14} className="text-gray-500" />
              </div>

              <span className="text-xs sm:text-sm text-gray-600 flex-1">
                {place}
              </span>

              <ChevronRight size={15} className="text-gray-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}