
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

let configured = false;

export function loadGoogleLibrary(library) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return Promise.reject(
      new Error("Google Maps API key is missing.")
    );
  }

  if (!configured) {
    setOptions({
      key: apiKey,
      v: "weekly",
    });

    configured = true;
  }

  return importLibrary(library);
}
