
import { useLocation, useNavigate } from "react-router-dom";
import {
 ArrowLeft,
 MapPin,
 Navigation,
 Clock3,
 Phone,
 MessageCircle,
 ShieldCheck,
 AlertTriangle,
 CarFront,
 CheckCircle2,
 MoreVertical,
} from "lucide-react";

import CampusMap from "../Map/CampusMap";

export default function RideInProgress() {
 const navigate = useNavigate();
 const location = useLocation();

 const {
  pickup,
  destination,
  rideType,
  paymentMethod,
  estimatedFare,
 } = location.state || {};

 if (!pickup || !destination) {
  return (
   <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
    <MapPin size={38} className="text-[#4A0E4E] mb-4" />
    <h2 className="text-xl font-bold text-[#241C26]">
     No active ride found
    </h2>
    <p className="text-sm text-gray-500 mt-2">
     Please book a ride to view your trip.
    </p>
    <button
     onClick={() => navigate("/book-ride")}
     className="mt-6 bg-[#4A0E4E] text-white px-6 py-3 rounded-xl font-semibold"
    >
     Book a ride
    </button>
   </div>
  );
 }

 const handleEndRide = () => {
  alert("Trip completion will be connected when the ride system is implemented.");
 };

 return (
  <div className="min-h-screen bg-[#F8F6F9] text-[#241C26] pb-8">
   {/* Header */}
   <header className="bg-white px-5 py-4 flex items-center justify-between border-b border-gray-100">
    <button
     onClick={() => navigate(-1)}
     className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center"
    >
     <ArrowLeft size={20} />
    </button>

    <div className="text-center">
     <h1 className="font-bold text-base">Ride in progress</h1>
     <p className="text-xs text-gray-500">Campus Ride</p>
    </div>

    <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
     <MoreVertical size={20} />
    </button>
   </header>

   <main className="max-w-3xl mx-auto px-4 pt-5 space-y-5">
    {/* Trip status */}
    <section className="bg-[#F1E8F2] border border-[#E8D8EA] rounded-2xl p-4 flex items-center gap-3">
     <div className="w-11 h-11 rounded-full bg-[#4A0E4E] text-white flex items-center justify-center">
      <Navigation size={21} />
     </div>

     <div className="flex-1">
      <p className="font-bold text-[#4A0E4E]">
       You're on your way!
      </p>
      <p className="text-xs text-gray-600 mt-1">
       Enjoy your trip. Your destination is ahead.
      </p>
     </div>

     <CheckCircle2 className="text-[#4A0E4E]" size={22} />
    </section>

    {/* Map */}
    <section className="bg-white rounded-2xl border border-gray-100 p-3 shadow-sm">
     <div className="flex items-center justify-between px-1 mb-3">
      <h2 className="font-bold">Your trip route</h2>
      <span className="text-xs text-gray-400">Route preview</span>
     </div>

     <CampusMap
      height="320px"
      pickup={pickup}
      destination={destination}
     />

     <div className="grid grid-cols-2 gap-3 mt-4">
      <div className="bg-[#F8F6F9] rounded-xl p-3">
       <div className="flex items-center gap-2 text-gray-500 text-xs">
        <Clock3 size={15} />
        Estimated arrival
       </div>
       <p className="font-bold text-lg mt-1">Calculating</p>
      </div>

      <div className="bg-[#F8F6F9] rounded-xl p-3">
       <div className="flex items-center gap-2 text-gray-500 text-xs">
        <Navigation size={15} />
        Trip status
       </div>
       <p className="font-bold text-lg mt-1">In progress</p>
      </div>
     </div>
    </section>

    {/* Route details */}
    <section className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
     <h2 className="font-bold mb-4">Trip details</h2>

     <div className="flex gap-3">
      <div className="flex flex-col items-center pt-1">
       <div className="w-3 h-3 rounded-full border-[3px] border-[#20948B]" />
       <div className="w-px h-12 border-l border-dashed border-gray-300" />
       <MapPin size={17} className="text-[#4A0E4E]" />
      </div>

      <div className="flex-1 space-y-5">
       <div>
        <p className="text-xs text-gray-400">Pickup location</p>
        <p className="text-sm font-semibold">
         {pickup.description || pickup.name || "Pickup location"}
        </p>
       </div>

       <div>
        <p className="text-xs text-gray-400">Destination</p>
        <p className="text-sm font-semibold">
         {destination.description || destination.name || "Destination"}
        </p>
       </div>
      </div>
     </div>
    </section>

    {/* Driver details */}
    <section className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
     <div className="flex items-center justify-between mb-4">
      <h2 className="font-bold">Your driver</h2>
      <span className="text-xs text-[#20948B] font-semibold">
       Assigned
      </span>
     </div>

     <div className="flex items-center gap-3">
      <div className="w-14 h-14 rounded-full bg-[#F1E8F2] flex items-center justify-center">
       <CarFront size={27} className="text-[#4A0E4E]" />
      </div>

      <div className="flex-1">
       <p className="font-bold">Samuel Ade</p>
       <p className="text-xs text-gray-500 mt-1">
        Sample driver profile
       </p>
       <p className="text-xs text-gray-500 mt-1">
        Toyota Corolla · Silver
       </p>
      </div>
     </div>

     <div className="grid grid-cols-2 gap-3 mt-4">
      <button
       onClick={() => alert("Calling will be connected later.")}
       className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-3 text-sm font-semibold"
      >
       <Phone size={17} />
       Call driver
      </button>

      <button
       onClick={() =>
        navigate("/chat", {
         state: {
          driverName: "Samuel Ade",
          pickup,
          destination,
         },
        })
       }
       className="flex items-center justify-center gap-2 bg-[#4A0E4E] text-white rounded-xl py-3 text-sm font-semibold"
      >
       <MessageCircle size={17} />
       Chat
      </button>
     </div>
    </section>

    {/* Payment summary */}
    <section className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
     <h2 className="font-bold mb-3">Payment summary</h2>

     <div className="flex justify-between text-sm">
      <span className="text-gray-500">Ride type</span>
      <span className="font-semibold capitalize">
       {rideType || "Private"}
      </span>
     </div>

     <div className="flex justify-between text-sm mt-3">
      <span className="text-gray-500">Payment method</span>
      <span className="font-semibold capitalize">
       {paymentMethod || "Wallet"}
      </span>
     </div>

     <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
      <span className="font-semibold">Estimated fare</span>
      <span className="text-lg font-bold text-[#4A0E4E]">
       {estimatedFare || "Not available"}
      </span>
     </div>

     <p className="text-[11px] text-gray-400 mt-2">
      Final fare may change if the trip details change.
     </p>
    </section>

    {/* Safety */}
    <section className="bg-[#F1FAF7] border border-[#D9EEE7] rounded-2xl p-4">
     <div className="flex items-center gap-2">
      <ShieldCheck size={20} className="text-[#20948B]" />
      <h2 className="font-bold text-sm">Your safety matters</h2>
     </div>

     <p className="text-xs text-gray-600 mt-2 leading-5">
      Share your trip details with someone you trust. If you need
      assistance, contact campus support.
     </p>

     <button
      onClick={() => alert("Emergency support will be connected later.")}
      className="mt-4 w-full border border-[#20948B] text-[#167A68] rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2"
     >
      <AlertTriangle size={17} />
      Emergency assistance
     </button>
    </section>

    {/* End trip */}
    <button
     onClick={handleEndRide}
     className="w-full bg-white border border-red-200 text-red-600 rounded-xl py-4 font-semibold text-sm"
    >
     End trip
    </button>

    <button
     onClick={() =>
      navigate("/ride-completed", {
       state: {
        pickup,
        destination,
        rideType,
        paymentMethod,
        estimatedFare,
       },
      })
     }
     className="w-full bg-[#4A0E4E] text-white rounded-xl py-3.5 font-semibold"
    >
     Preview completed ride
    </button>

    <p className="text-center text-xs text-gray-400">
     Campus Ride · Fast, safe, and smart campus mobility.
    </p>
   </main>
  </div>
 );
}
