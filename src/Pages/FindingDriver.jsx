
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
 ArrowLeft,
 MapPin,
 CircleDot,
 CarFront,
 ShieldCheck,
 Clock3,
 X,
 Search,
 Users,
} from "lucide-react";
import CampusMap from "../Map/CampusMap";


export default function FindingDriver() {
 const navigate = useNavigate();
 const { state } = useLocation();

 const {
  pickup,
  destination,
  rideType,
  paymentMethod,
  estimatedFare,
 } = state || {};

 const [searchStatus, setSearchStatus] = useState("searching");

 useEffect(() => {
  if (!pickup || !destination) return;

  // UI preview only. Real driver matching will replace this.
  const timer = setTimeout(() => {
   setSearchStatus("waiting");
  }, 5000);

  return () => clearTimeout(timer);
 }, [pickup, destination]);

 if (!pickup || !destination) {
  return (
   <div className="min-h-screen bg-[#FAF9FB] flex flex-col items-center justify-center px-6 text-center">
    <MapPin size={40} className="text-[#4A0E4E] mb-4" />

    <h2 className="text-xl font-bold text-[#241C26]">
     Booking information unavailable
    </h2>

    <p className="text-sm text-gray-500 mt-2">
     Please start your booking again.
    </p>

    <button
     onClick={() => navigate("/book-ride")}
     className="mt-6 px-6 py-3 rounded-xl bg-[#4A0E4E] text-white font-semibold"
    >
     Book a ride
    </button>
   </div>
  );
 }

 const cancelSearch = () => {
  navigate("/my-rides");
 };

 return (
  <div className="min-h-screen bg-[#FAF9FB] pb-8">
   {/* Header */}
   <header className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex items-center gap-4">
    <button
     onClick={() => navigate(-1)}
     className="w-11 h-11 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-[#4A0E4E]"
    >
     <ArrowLeft size={20} />
    </button>

    <div>
     <h1 className="text-xl font-bold text-[#241C26]">
      Finding your driver
     </h1>
     <p className="text-sm text-gray-500">
      We're looking for a nearby campus driver.
     </p>
    </div>
   </header>

   <main className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5">
    {/* Map */}
    <section className="bg-white rounded-2xl border border-gray-100 p-3 shadow-sm">
     <div className="flex items-center justify-between px-2 py-2 mb-2">
      <h2 className="font-semibold text-[#241C26]">
       Your pickup area
      </h2>

      <span className="text-xs text-[#20948B] flex items-center gap-1">
       <span className="w-2 h-2 rounded-full bg-[#20948B] animate-pulse" />
       Live preview
      </span>
     </div>

     <CampusMap
      height="480px"
      pickup={pickup}
      destination={destination}
     />
    </section>

    {/* Booking information */}
    <div className="space-y-4">
     {/* Search status */}
     <section className="bg-white rounded-2xl border border-gray-100 p-5 text-center">
      <div className="relative w-24 h-24 mx-auto mb-4 flex items-center justify-center">
       <div className="absolute inset-0 rounded-full border-4 border-[#F3E9FA]" />
       <div className="absolute inset-0 rounded-full border-4 border-t-[#4A0E4E] animate-spin" />

       <div className="w-16 h-16 rounded-full bg-[#F3E9FA] flex items-center justify-center text-[#4A0E4E]">
        <Search size={29} />
       </div>
      </div>

      <h2 className="text-lg font-bold text-[#241C26]">
       {searchStatus === "searching"
        ? "Searching for drivers"
        : "Still looking for a driver"}
      </h2>

      <p className="text-sm text-gray-500 mt-2">
       {searchStatus === "searching"
        ? "Checking for available drivers around your campus."
        : "We're waiting for an available driver to accept your request."}
      </p>

      <div className="mt-5 bg-[#FAF6FB] rounded-xl p-3 flex items-center justify-center gap-2 text-xs text-[#4A0E4E]">
       <ShieldCheck size={16} />
       Campus driver matching
      </div>
     </section>

     {/* Route */}
     <section className="bg-white rounded-2xl border border-gray-100 p-5">
      <h3 className="font-bold text-[#241C26] mb-4">
       Trip details
      </h3>

      <div className="flex gap-3">
       <div className="flex flex-col items-center pt-1">
        <CircleDot size={16} className="text-[#20948B]" />
        <div className="h-10 border-l border-dashed border-gray-300 my-1" />
        <MapPin size={18} className="text-[#4A0E4E]" />
       </div>

       <div className="flex-1 space-y-4 min-w-0">
        <div>
         <p className="text-[10px] text-gray-400 font-semibold">
          PICKUP
         </p>
         <p className="text-sm font-semibold text-[#241C26]">
          {pickup.address || pickup.name}
         </p>
        </div>

        <div>
         <p className="text-[10px] text-gray-400 font-semibold">
          DESTINATION
         </p>
         <p className="text-sm font-semibold text-[#241C26]">
          {destination.address || destination.name}
         </p>
        </div>
       </div>
      </div>
     </section>

     {/* Selected ride */}
     <section className="bg-white rounded-2xl border border-gray-100 p-5">
      <h3 className="font-bold text-[#241C26] mb-4">
       Your selection
      </h3>

      <div className="flex items-center gap-3">
       <div className="w-12 h-12 rounded-xl bg-[#F3E9FA] text-[#4A0E4E] flex items-center justify-center">
        {rideType === "shared" ? (
         <Users size={25} />
        ) : (
         <CarFront size={25} />
        )}
       </div>

       <div className="flex-1">
        <p className="text-sm font-semibold text-[#241C26]">
         {rideType === "shared" ? "Shared Ride" : "Private Ride"}
        </p>
        <p className="text-xs text-gray-400 mt-1">
         {paymentMethod === "wallet"
          ? "Campus Ride Wallet"
          : "Card / Online payment"}
        </p>
       </div>

       <p className="font-bold text-[#4A0E4E]">
        {estimatedFare}
       </p>
      </div>
     </section>

     <div className="flex items-center gap-2 text-xs text-gray-500 px-1">
      <Clock3 size={15} className="text-[#20948B]" />
      Driver availability may affect your waiting time.
     </div>
    </div>
   </main>

   {/* Cancel */}
   <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-5">
    <button
     onClick={cancelSearch}
     className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
    >
     <X size={17} />
     Cancel request
    </button>
    <button
     onClick={() =>
      navigate("/driver-assigned", {
       state: {
        pickup,
        destination,
        rideType,
        paymentMethod,
        estimatedFare,
       },
      })
     }
     className="mt-3 w-full py-3 rounded-xl bg-[#4A0E4E] text-white font-semibold"
    >
     Preview driver assigned screen
    </button>
   </div>
  </div>
 );
}
