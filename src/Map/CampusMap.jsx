
// import { useEffect, useRef, useState } from "react";
// import { loadGoogleLibrary } from "../utils/googleMapsLoader";

// export default function CampusMap({
//   center = {
//     lat: 7.777806366758056,
//     lng: 5.308511272114005,
//   },
//   zoom = 17,
//   height = "500px",
//   className = "",
// }) {
//   const mapRef = useRef(null);
//   const mapInstance = useRef(null);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let isMounted = true;

//     async function initializeMap() {
//       try {
//         setLoading(true);
//         setError("");

//         // Load Google Maps using the shared loader
//         await loadGoogleLibrary("maps");

//         if (!isMounted || !mapRef.current) return;

//         const { Map, MapTypeId } =
//           await window.google.maps.importLibrary("maps");

//         if (!isMounted || !mapRef.current) return;

//         // Initialize the map
//         const map = new Map(mapRef.current, {
//           center,
//           zoom,
//           mapTypeId: MapTypeId.HYBRID,

//           mapTypeControl: true,
//           // mapTypeControlOptions: {
//           //   position: ControlPosition.TOP_RIGHT,
//           // },

//           zoomControl: true,
//           streetViewControl: false,
//           fullscreenControl: true,
//           gestureHandling: "greedy",
//           clickableIcons: true,
//         });

//         mapInstance.current = map;

//         if (isMounted) {
//           setLoading(false);
//         }
//       } catch (err) {
//         console.error("Campus Ride Map Error:", err);

//         if (isMounted) {
//           setError(err.message || "Unable to load the map.");
//           setLoading(false);
//         }
//       }
//     }

//     initializeMap();

//     return () => {
//       isMounted = false;
//       mapInstance.current = null;
//     };
//   }, [center, zoom]);

//   return (
//     <div
//       className={`relative w-full overflow-hidden rounded-2xl ${className}`}
//       style={{ height, minHeight: "300px" }}
//     >
//       <div ref={mapRef} className="w-full h-full" />

//       {loading && (
//         <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100">
//           <div className="flex items-center gap-3 text-sm text-gray-600">
//             <div className="w-5 h-5 border-2 border-gray-300 border-t-[#4A0E4E] rounded-full animate-spin" />
//             Loading map...
//           </div>
//         </div>
//       )}

//       {error && (
//         <div className="absolute inset-0 z-20 flex items-center justify-center bg-gray-100 p-5 text-center">
//           <p className="text-sm text-red-600">{error}</p>
//         </div>
//       )}
//     </div>
//   );
// }






import { useEffect, useRef, useState } from "react";
import { loadGoogleLibrary } from "../utils/googleMapsLoader";

export default function CampusMap({
  center = {
    lat: 7.777806366758056,
    lng: 5.308511272114005,
  },
  zoom = 17,
  height = "500px",
  className = "",
  pickup = null,
  destination = null,
  onRouteReady,
}) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);
  const routeRendererRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function initializeMap() {
      try {
        setLoading(true);
        setError("");

        await loadGoogleLibrary("maps");

        const { Map, MapTypeId } =
          await window.google.maps.importLibrary("maps");

        if (!active || !mapRef.current) return;

        mapInstance.current = new Map(mapRef.current, {
          center,
          zoom,
          mapTypeId: MapTypeId.HYBRID,
          mapTypeControl: true,
          zoomControl: true,
          streetViewControl: false,
          fullscreenControl: true,
          gestureHandling: "greedy",
          clickableIcons: true,
        });

        setLoading(false);
      } catch (err) {
        console.error("Campus Ride Map Error:", err);

        if (active) {
          setError(err.message || "Unable to load map.");
          setLoading(false);
        }
      }
    }

    initializeMap();

    return () => {
      active = false;
      mapInstance.current = null;
    };
  }, []);

  // Update markers and route when locations change
  useEffect(() => {
    let active = true;

    async function updateRoute() {
      const map = mapInstance.current;

      if (!map) return;


      if (!active) return;

      // Clear previous markers
   markersRef.current.forEach((marker) => {
  marker.setMap(null);
});

      markersRef.current = [];

      // Remove previous route
      if (routeRendererRef.current) {
        routeRendererRef.current.setMap(null);
        routeRendererRef.current = null;
      }

      if (!pickup && !destination) {
        map.setCenter(center);
        map.setZoom(zoom);
        onRouteReady?.(null);
        return;
      }

      const bounds = new window.google.maps.LatLngBounds();

   const addMarker = (location, color, title) => {
  if (!location) return;

  const marker = new window.google.maps.Marker({
    map,
    position: {
      lat: location.latitude,
      lng: location.longitude,
    },
    title,
    icon: {
      path: window.google.maps.SymbolPath.CIRCLE,
      scale: 9,
      fillColor: color,
      fillOpacity: 1,
      strokeColor: "#FFFFFF",
      strokeWeight: 3,
    },
  });

  markersRef.current.push(marker);
};

      addMarker(pickup, "#4A0E4E", "Pickup location");
      addMarker(destination, "#20948B", "Destination");

      if (pickup && destination) {
        map.fitBounds(bounds, 80);

        try {
          await loadGoogleLibrary("routes");

          const { Route } =
            await window.google.maps.importLibrary("routes");

          const response = await Route.computeRoutes({
            origin: {
              lat: pickup.latitude,
              lng: pickup.longitude,
            },
            destination: {
              lat: destination.latitude,
              lng: destination.longitude,
            },
            travelMode: "DRIVING",
            fields: ["path", "distanceMeters", "durationMillis"],
          });

          if (!active) return;

          const route = response.routes?.[0];

          if (!route) {
            onRouteReady?.(null);
            return;
          }

          const polyline = new window.google.maps.Polyline({
            path: route.path,
            strokeColor: "#4A0E4E",
            strokeOpacity: 0.9,
            strokeWeight: 6,
            map,
          });

          routeRendererRef.current = {
            setMap: (nextMap) => polyline.setMap(nextMap),
          };

          onRouteReady?.({
            distanceMeters: route.distanceMeters,
            durationMillis: route.durationMillis,
          });

          map.fitBounds(bounds, 80);
        } catch (err) {
          console.error("Route error:", err);
          onRouteReady?.(null);
        }
      } else {
        const location = pickup || destination;

        map.setCenter({
          lat: location.latitude,
          lng: location.longitude,
        });

        map.setZoom(16);
        onRouteReady?.(null);
      }
    }

    updateRoute();

    return () => {
      active = false;
    };
  }, [pickup, destination]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl ${className}`}
      style={{ height, minHeight: "300px" }}
    >
      <div ref={mapRef} className="w-full h-full" />

      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100">
          Loading map...
        </div>
      )}

      {error && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-gray-100 p-5 text-center">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
    </div>
  );
}

function createMarker(color) {
  const element = document.createElement("div");

  element.style.width = "18px";
  element.style.height = "18px";
  element.style.background = color;
  element.style.border = "3px solid white";
  element.style.borderRadius = "50%";
  element.style.boxShadow = "0 2px 8px rgba(0,0,0,0.35)";

  return element;
}
