
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";


// import BookRideTop from "../components/Screens/BookRide/BookRideTop";
// import LocationSelector from "../components/Screens/BookRide/LocationSelector";
// import MapSection from "../components/Screens/BookRide/MapSection";
// import BookingButton from "../components/Screens/BookRide/BookingButton";
// import ResponsiveHeader from "../components/common/ResponsiveHeader";

// export default function BookRide() {
//  const navigate = useNavigate();

//  const [pickup, setPickup] = useState(null);
//  const [destination, setDestination] = useState(null);
//  const [routeInfo, setRouteInfo] = useState(null);
//  const handleContinue = () => {
//   if (!pickup || !destination) return;

//   navigate("/ride-options", {
//    state: {
//     pickup,
//     destination,
//    },
//   });
//  };
//  return (
//   <div className="min-h-[100dvh] bg-white">
//    <main className="pb-[110px] max-w-3xl mx-auto">
//     <BookRideTop />

//     <LocationSelector
//      pickup={pickup}
//      destination={destination}
//      setPickup={setPickup}
//      setDestination={setDestination}
//     />

//     <MapSection
//      pickup={pickup}
//      destination={destination}
//      onRouteReady={setRouteInfo}
//     />
//     {routeInfo && (
//      <div className="flex gap-6 text-sm text-[#241C26]">
//       <p>
//        Distance:{" "}
//        <strong>
//         {(routeInfo.distanceMeters / 1000).toFixed(1)} km
//        </strong>
//       </p>

//       <p>
//        Estimated time:{" "}
//        <strong>
//         {Math.ceil(routeInfo.durationMillis / 60000)} mins
//        </strong>
//       </p>
//      </div>
//     )}

//     <BookingButton
//      pickup={pickup}
//      destination={destination}
//      onContinue={handleContinue}
//     />
//    </main>

//    <ResponsiveHeader />
//   </div>
//  );
// }



import { useState } from "react";
import { useNavigate } from "react-router-dom";

import BookRideTop from "../components/Screens/BookRide/BookRideTop";
import LocationSelector from "../components/Screens/BookRide/LocationSelector";
import MapSection from "../components/Screens/BookRide/MapSection";
import BookingButton from "../components/Screens/BookRide/BookingButton";
import ResponsiveHeader from "../components/common/ResponsiveHeader";

export default function BookRide() {
  const navigate = useNavigate();

  const [pickup, setPickup] = useState(null);
  const [destination, setDestination] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);

  const handleContinue = () => {
    if (!pickup || !destination) return;

    navigate("/ride-options", {
      state: {
        pickup,
        destination,
        routeInfo,
      },
    });
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF9FB]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-44 md:pb-12">
        <BookRideTop />

        <div className="grid grid-cols-1 lg:grid-cols-[430px_minmax(0,1fr)] gap-5 lg:gap-7 items-start">
          {/* Location selection */}
          <section className="space-y-5">
            <LocationSelector
              pickup={pickup}
              destination={destination}
              setPickup={setPickup}
              setDestination={setDestination}
            />

            {/* Route summary */}
            {pickup && destination && (
              <div className="bg-white border border-[#EEE8F0] rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#F3E9FA] flex items-center justify-center">
                    <span className="text-[#4A0E4E]">↗</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#241C26]">
                      Your journey
                    </h3>
                    <p className="text-xs text-gray-400">
                      Pickup to destination
                    </p>
                  </div>
                </div>

                {routeInfo ? (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#F8F4FA] rounded-xl p-3">
                      <p className="text-xs text-gray-500">Distance</p>
                      <p className="text-lg font-bold text-[#4A0E4E] mt-1">
                        {(routeInfo.distanceMeters / 1000).toFixed(1)} km
                      </p>
                    </div>

                    <div className="bg-[#F8F4FA] rounded-xl p-3">
                      <p className="text-xs text-gray-500">
                        Estimated time
                      </p>
                      <p className="text-lg font-bold text-[#4A0E4E] mt-1">
                        {Math.ceil(routeInfo.durationMillis / 60000)} mins
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-gray-500">
                    Calculating your route...
                  </p>
                )}
              </div>
            )}

            <div className="hidden md:block">
              <BookingButton
                pickup={pickup}
                destination={destination}
                onContinue={handleContinue}
              />
            </div>
          </section>

          {/* Map */}
          <section className="lg:sticky lg:top-5">
            <MapSection
              pickup={pickup}
              destination={destination}
              routeInfo={routeInfo}
              onRouteReady={setRouteInfo}
            />
          </section>
        </div>
      </main>

      {/* Mobile booking action */}
      <div className="md:hidden">
        <BookingButton
          pickup={pickup}
          destination={destination}
          onContinue={handleContinue}
        />
      </div>

      <ResponsiveHeader />
    </div>
  );
}