import CampusMap from "../../../Map/CampusMap";
import { Map, Navigation, CircleDot, MapPin } from "lucide-react";

export default function MapSection({
  pickup,
  destination,
  routeInfo,
  onRouteReady,
}) {
  const hasLocations = Boolean(pickup && destination);

  return (
    <div className="bg-white rounded-2xl border border-[#EEE8F0] p-3 sm:p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-4 px-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F3E9FA] flex items-center justify-center">
            <Map size={19} className="text-[#4A0E4E]" />
          </div>

          <div>
            <h2 className="font-bold text-[#241C26] text-sm sm:text-base">
              Route preview
            </h2>

            <p className="text-xs text-gray-400 mt-0.5">
              {hasLocations
                ? "Your selected journey"
                : "Your map will appear here"}
            </p>
          </div>
        </div>

        <span className="text-[10px] sm:text-xs bg-[#F8F4FA] text-[#4A0E4E] px-3 py-1.5 rounded-full font-semibold">
          Campus map
        </span>
      </div>

      <div className="relative rounded-xl overflow-hidden bg-[#F3F0F4]">
        <CampusMap
          height="min(65vh, 540px)"
          pickup={pickup}
          destination={destination}
          onRouteReady={onRouteReady}
        />

        {!hasLocations && (
          <div className="absolute bottom-4 left-3 right-3 pointer-events-none">
            <div className="bg-white/95 backdrop-blur-sm border border-white rounded-xl px-3 py-3 shadow-lg flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F3E9FA] flex items-center justify-center shrink-0">
                <Navigation size={17} className="text-[#4A0E4E]" />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#241C26]">
                  Select your locations
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Your pickup and destination will appear on the map.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Map legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <CircleDot size={13} className="text-[#4A0E4E]" />
            <span className="text-[11px] text-gray-500">
              Pickup
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={13} className="text-[#20948B]" />
            <span className="text-[11px] text-gray-500">
              Destination
            </span>
          </div>
        </div>

        {routeInfo && (
          <span className="text-[11px] font-semibold text-[#4A0E4E]">
            {(routeInfo.distanceMeters / 1000).toFixed(1)} km route
          </span>
        )}
      </div>
    </div>
  );
}