
import { useLocation, useNavigate } from "react-router-dom";
import {
 ArrowLeft,
 MapPin,
 CircleDot,
 Phone,
 MessageCircle,
 ShieldCheck,
 CarFront,
 Star,
 Clock3,
 X,
 Navigation,
 UserRound,
} from "lucide-react";
import CampusMap from "../Map/CampusMap";


export default function DriverAssigned() {
 const navigate = useNavigate();
 const { state } = useLocation();

 const {
  pickup,
  destination,
  rideType,
  paymentMethod,
  estimatedFare,
 } = state || {};

 if (!pickup || !destination) {
  return (
   <div className="min-h-screen bg-[#FAF9FB] flex flex-col items-center justify-center px-6 text-center">
    <CarFront size={40} className="text-[#4A0E4E] mb-4" />
    <h2 className="text-xl font-bold text-[#241C26]">
     Ride information unavailable
    </h2>
    <p className="text-sm text-gray-500 mt-2">
     Please start a new booking.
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

 const driver = {
  name: "Samuel Ade",
  rating: "4.9",
  trips: "128 rides",
  vehicle: "Toyota Corolla",
  color: "Silver",
  plate: "EKY 234 AB",
  eta: "4 mins",
 };

 const handleChat = () => {
  navigate("/chat", {
   state: {
    driver,
    pickup,
    destination,
   },
  });
 };

 const handleCall = () => {
  // Replace with the assigned driver's real phone number later.
  alert("Driver calling will be available when driver matching is connected.");
 };

 const handleCancel = () => {
  navigate("/my-rides");
 };

 return (
  <div className="min-h-screen bg-[#FAF9FB] pb-8">
   <main className="max-w-5xl mx-auto px-4 sm:px-6">

    {/* Header */}
    <header className="flex items-center gap-4 py-6">
     <button
      onClick={() => navigate(-1)}
      className="w-11 h-11 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-[#4A0E4E]"
     >
      <ArrowLeft size={20} />
     </button>

     <div className="flex-1">
      <h1 className="text-xl font-bold text-[#241C26]">
       Driver assigned
      </h1>
      <p className="text-sm text-gray-500">
       Your driver is on the way.
      </p>
     </div>

     <span className="flex items-center gap-1.5 text-xs font-semibold text-[#20948B] bg-[#EAF7F3] px-3 py-2 rounded-full">
      <span className="w-2 h-2 rounded-full bg-[#20948B]" />
      Assigned
     </span>
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5">

     {/* Map */}
     <section className="bg-white rounded-2xl border border-gray-100 p-3 shadow-sm">
      <div className="flex items-center justify-between px-2 py-2 mb-2">
       <h2 className="font-semibold text-[#241C26]">
        Driver's location
       </h2>

       <span className="text-xs text-[#20948B] flex items-center gap-1">
        <Navigation size={13} />
        On the way
       </span>
      </div>

      <CampusMap
       height="480px"
       pickup={pickup}
       destination={destination}
      />
     </section>

     {/* Details */}
     <div className="space-y-4">

      {/* ETA */}
      <section className="bg-[#4A0E4E] rounded-2xl p-5 text-white">
       <p className="text-sm text-white/70">
        Your driver arrives in
       </p>

       <div className="flex items-end gap-2 mt-2">
        <h2 className="text-4xl font-bold">
         {driver.eta}
        </h2>
        <span className="text-sm text-white/70 mb-1">
         minutes
        </span>
       </div>

       <div className="flex items-center gap-2 mt-4 text-xs text-white/80">
        <Clock3 size={15} />
        Estimated arrival time
       </div>
      </section>

      {/* Driver profile */}
      <section className="bg-white rounded-2xl border border-gray-100 p-5">
       <h3 className="font-bold text-[#241C26] mb-4">
        Your driver
       </h3>

       <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-full bg-[#F3E9FA] flex items-center justify-center text-[#4A0E4E]">
         <UserRound size={29} />
        </div>

        <div className="flex-1">
         <p className="font-bold text-[#241C26]">
          {driver.name}
         </p>

         <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
          <span className="flex items-center gap-1 text-[#B7791F]">
           <Star size={13} fill="currentColor" />
           {driver.rating}
          </span>
          <span>•</span>
          <span>{driver.trips}</span>
         </div>
        </div>

        <span className="text-xs font-semibold text-[#20948B] bg-[#EAF7F3] px-2 py-1 rounded-full">
         Verified
        </span>
       </div>

       <div className="grid grid-cols-2 gap-3 mt-5">
        <button
         onClick={handleCall}
         className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F3E9FA] text-[#4A0E4E] font-semibold text-sm"
        >
         <Phone size={16} />
         Call
        </button>

        <button
         onClick={handleChat}
         className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#4A0E4E] text-white font-semibold text-sm"
        >
         <MessageCircle size={16} />
         Message
        </button>
       </div>
      </section>

      {/* Vehicle */}
      <section className="bg-white rounded-2xl border border-gray-100 p-5">
       <h3 className="font-bold text-[#241C26] mb-4">
        Vehicle details
       </h3>

       <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#F3E9FA] flex items-center justify-center text-[#4A0E4E]">
         <CarFront size={26} />
        </div>

        <div className="flex-1">
         <p className="text-sm font-bold text-[#241C26]">
          {driver.vehicle}
         </p>
         <p className="text-xs text-gray-500 mt-1">
          {driver.color}
         </p>
        </div>
       </div>

       <div className="mt-4 bg-[#FAF9FB] rounded-xl p-3">
        <p className="text-[10px] text-gray-400 font-semibold">
         VEHICLE REGISTRATION
        </p>
        <p className="font-bold tracking-wider text-[#241C26] mt-1">
         {driver.plate}
        </p>
       </div>
      </section>

      {/* Route */}
      <section className="bg-white rounded-2xl border border-gray-100 p-5">
       <h3 className="font-bold text-[#241C26] mb-4">
        Trip summary
       </h3>

       <div className="flex gap-3">
        <div className="flex flex-col items-center pt-1">
         <CircleDot size={16} className="text-[#20948B]" />
         <div className="h-9 border-l border-dashed border-gray-300 my-1" />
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

       <div className="border-t border-gray-100 mt-4 pt-4 flex items-center justify-between">
        <span className="text-sm text-gray-500">
         Estimated fare
        </span>
        <span className="font-bold text-[#4A0E4E]">
         {estimatedFare || "Not available"}
        </span>
       </div>
      </section>

      <div className="flex items-center gap-2 text-xs text-gray-500 px-1">
       <ShieldCheck size={15} className="text-[#20948B]" />
       Your ride is covered by Campus Ride safety features.
      </div>

      <button
       onClick={() =>
        navigate("/ride-in-progress", {
         state: {
          pickup,
          destination,
          rideType,
          paymentMethod,
          estimatedFare,
         },
        })
       }
       className="w-full bg-[#4A0E4E] text-white py-4 rounded-xl font-semibold"
      >
       Preview ride in progress
      </button>

     </div>
    </div>

    {/* Cancel */}
    <button
     onClick={handleCancel}
     className="mt-5 flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
    >
     <X size={17} />
     Cancel ride
    </button>
   </main>
  </div>
 );
}
