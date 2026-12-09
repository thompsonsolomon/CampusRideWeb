
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CircleDot,
  CarFront,
  Users,
  Wallet,
  CreditCard,
  ShieldCheck,
  ChevronRight,
  Clock3,
  Pencil,
} from "lucide-react";

const rideDetails = {
  private: {
    name: "Private Ride",
    description: "A ride reserved just for you",
    price: "₦1,500",
    icon: CarFront,
  },
  shared: {
    name: "Shared Ride",
    description: "Share your journey with other students",
    price: "₦900",
    icon: Users,
  },
};

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const { pickup, destination, rideType, paymentMethod } = state || {};

  if (!pickup || !destination || !rideType || !paymentMethod) {
    return (
      <div className="min-h-screen bg-[#FAF9FB] flex flex-col items-center justify-center px-6 text-center">
        <MapPin size={40} className="text-[#4A0E4E] mb-4" />

        <h2 className="text-xl font-bold text-[#241C26]">
          Booking details unavailable
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          Please select your route and ride option again.
        </p>

        <button
          onClick={() => navigate("/book-ride")}
          className="mt-6 px-6 py-3 rounded-xl bg-[#4A0E4E] text-white font-semibold"
        >
          Start again
        </button>
      </div>
    );
  }

  const ride = rideDetails[rideType];

  if (!ride) {
    return (
      <div className="min-h-screen bg-[#FAF9FB] flex items-center justify-center">
        <button
          onClick={() => navigate("/ride-options")}
          className="px-6 py-3 rounded-xl bg-[#4A0E4E] text-white"
        >
          Select a ride again
        </button>
      </div>
    );
  }

  const RideIcon = ride.icon;

  const handleConfirm = () => {
    navigate("/finding-driver", {
      state: {
        pickup,
        destination,
        rideType,
        paymentMethod,
        estimatedFare: ride.price,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9FB] pb-32">
      <main className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <header className="flex items-center gap-4 py-6">
          <button
            onClick={() => navigate(-1)}
            className="w-11 h-11 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-[#4A0E4E]"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-xl font-bold text-[#241C26]">
              Confirm your ride
            </h1>
            <p className="text-sm text-gray-500">
              Review your booking details.
            </p>
          </div>
        </header>

        {/* Confirmation status */}
        <div className="bg-[#F3E9FA] rounded-2xl p-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#4A0E4E]">
            <ShieldCheck size={23} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#4A0E4E]">
              Almost ready to go!
            </h2>
            <p className="text-xs text-[#7A3A7D] mt-1">
              Check your trip information before confirming.
            </p>
          </div>
        </div>

        {/* Route */}
        <section className="mt-5 bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-[#241C26]">
              Your route
            </h2>

            <button
              onClick={() => navigate("/book-ride")}
              className="flex items-center gap-1 text-xs font-semibold text-[#4A0E4E]"
            >
              <Pencil size={13} />
              Edit
            </button>
          </div>

          <div className="flex gap-3">
            <div className="flex flex-col items-center pt-1">
              <CircleDot size={17} className="text-[#20948B]" />
              <div className="h-12 border-l-2 border-dashed border-gray-300 my-1" />
              <MapPin size={19} className="text-[#4A0E4E]" />
            </div>

            <div className="flex-1 space-y-5 min-w-0">
              <div>
                <p className="text-[10px] text-gray-400 font-semibold mb-1">
                  PICKUP LOCATION
                </p>
                <p className="text-sm font-semibold text-[#241C26]">
                  {pickup.address || pickup.name}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-gray-400 font-semibold mb-1">
                  DESTINATION
                </p>
                <p className="text-sm font-semibold text-[#241C26]">
                  {destination.address || destination.name}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ride details */}
        <section className="mt-5 bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#241C26]">
              Ride details
            </h2>

            <button
              onClick={() => navigate("/ride-options", { state })}
              className="text-xs font-semibold text-[#4A0E4E]"
            >
              Change
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#F3E9FA] flex items-center justify-center text-[#4A0E4E]">
              <RideIcon size={28} />
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-[#241C26]">
                {ride.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {ride.description}
              </p>
            </div>

            <p className="font-bold text-[#241C26]">
              {ride.price}
            </p>
          </div>
        </section>

        {/* Payment */}
        <section className="mt-5 bg-white rounded-2xl border border-gray-100 p-5">
          <h2 className="font-bold text-[#241C26] mb-4">
            Payment method
          </h2>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#F3E9FA] flex items-center justify-center text-[#4A0E4E]">
              {paymentMethod === "wallet" ? (
                <Wallet size={22} />
              ) : (
                <CreditCard size={22} />
              )}
            </div>

            <div>
              <p className="text-sm font-semibold text-[#241C26]">
                {paymentMethod === "wallet"
                  ? "Campus Ride Wallet"
                  : "Card / Online payment"}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                {paymentMethod === "wallet"
                  ? "Wallet payment selected"
                  : "Online payment selected"}
              </p>
            </div>
          </div>
        </section>

        {/* Fare summary */}
        <section className="mt-5 bg-white rounded-2xl border border-gray-100 p-5">
          <h2 className="font-bold text-[#241C26] mb-4">
            Fare summary
          </h2>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Estimated ride fare
            </span>

            <span className="text-sm font-semibold text-[#241C26]">
              {ride.price}
            </span>
          </div>

          <div className="border-t border-dashed border-gray-200 mt-4 pt-4 flex items-center justify-between">
            <span className="font-bold text-[#241C26]">
              Estimated total
            </span>

            <span className="text-xl font-bold text-[#4A0E4E]">
              {ride.price}
            </span>
          </div>

          <p className="text-[11px] text-gray-400 mt-3">
            This is an illustrative fare and may change when actual pricing is connected.
          </p>
        </section>

        <div className="flex items-center gap-2 text-xs text-gray-500 mt-5">
          <Clock3 size={15} className="text-[#20948B]" />
          Your driver will be assigned after you submit your request.
        </div>
      </main>

      {/* Bottom action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-4 z-40">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handleConfirm}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#4A0E4E] hover:bg-[#7A3A7D] text-white font-semibold transition"
          >
            Confirm booking
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
    </div>
  );
}
