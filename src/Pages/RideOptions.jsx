
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CircleDot,
  CarFront,
  Users,
  Clock3,
  Wallet,
  CreditCard,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

const rideOptions = [
  {
    id: "private",
    name: "Private Ride",
    description: "A ride reserved just for you.",
    capacity: "1–4 passengers",
    time: "Fastest option",
    price: "₦1,500",
    icon: CarFront,
  },
  {
    id: "shared",
    name: "Shared Ride",
    description: "Share your journey and split the fare.",
    capacity: "Share available seats",
    time: "May take longer",
    price: "₦900",
    icon: Users,
  },
];

export default function RideOptions() {
  const navigate = useNavigate();
  const location = useLocation();

  const { pickup, destination } = location.state || {};

  const [selectedRide, setSelectedRide] = useState("private");
  const [paymentMethod, setPaymentMethod] = useState("wallet");

  if (!pickup || !destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#FAF9FB]">
        <MapPin size={38} className="text-[#4A0E4E] mb-4" />
        <h2 className="text-xl font-bold text-[#241C26]">
          No route selected
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Please select your pickup and destination first.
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

  const handleContinue = () => {
    navigate("/booking-confirmation", {
      state: {
        pickup,
        destination,
        rideType: selectedRide,
        paymentMethod,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9FB] pb-32">
      <main className="max-w-3xl mx-auto px-4 sm:px-6">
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
              Choose your ride
            </h1>
            <p className="text-sm text-gray-500">
              Select how you'd like to travel.
            </p>
          </div>
        </header>

        {/* Route summary */}
        <section className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex gap-3">
            <div className="flex flex-col items-center pt-1">
              <CircleDot size={17} className="text-[#20948B]" />
              <div className="w-px h-10 border-l border-dashed border-gray-300 my-1" />
              <MapPin size={18} className="text-[#4A0E4E]" />
            </div>

            <div className="flex-1 min-w-0 space-y-5">
              <div>
                <p className="text-xs text-gray-400 mb-1">PICKUP</p>
                <p className="text-sm font-semibold text-[#241C26] truncate">
                  {pickup.address || pickup.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">DESTINATION</p>
                <p className="text-sm font-semibold text-[#241C26] truncate">
                  {destination.address || destination.name}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/book-ride")}
            className="mt-5 pt-4 border-t border-gray-100 w-full text-left text-sm font-semibold text-[#4A0E4E]"
          >
            Edit route
          </button>
        </section>

        {/* Ride selection */}
        <section className="mt-7">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#241C26]">
              Available ride types
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Choose the option that works best for you.
            </p>
          </div>

          <div className="space-y-3">
            {rideOptions.map((ride) => {
              const Icon = ride.icon;
              const active = selectedRide === ride.id;

              return (
                <button
                  key={ride.id}
                  onClick={() => setSelectedRide(ride.id)}
                  className={`w-full text-left bg-white rounded-2xl border-2 p-4 transition ${
                    active
                      ? "border-[#4A0E4E] shadow-sm"
                      : "border-gray-100 hover:border-[#D9C5DC]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                      active
                        ? "bg-[#F3E9FA] text-[#4A0E4E]"
                        : "bg-gray-50 text-gray-500"
                    }`}>
                      <Icon size={27} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-[#241C26]">
                          {ride.name}
                        </h3>
                        {ride.id === "private" && (
                          <span className="text-[10px] font-semibold bg-[#F3E9FA] text-[#4A0E4E] px-2 py-1 rounded-full">
                            Recommended
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-gray-500 mt-1">
                        {ride.description}
                      </p>

                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-[11px] text-gray-400">
                        <span className="flex items-center gap-1">
                          <Users size={12} />
                          {ride.capacity}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock3 size={12} />
                          {ride.time}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-[#241C26]">
                        {ride.price}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-1">
                        Sample fare
                      </p>
                      <div className={`w-5 h-5 rounded-full border-2 ml-auto mt-3 flex items-center justify-center ${
                        active
                          ? "border-[#4A0E4E]"
                          : "border-gray-300"
                      }`}>
                        {active && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#4A0E4E]" />
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Payment method */}
        <section className="mt-7">
          <h2 className="text-lg font-bold text-[#241C26] mb-4">
            Payment method
          </h2>

          <div className="bg-white border border-gray-100 rounded-2xl p-2 space-y-2">
            <button
              onClick={() => setPaymentMethod("wallet")}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border ${
                paymentMethod === "wallet"
                  ? "border-[#4A0E4E] bg-[#FAF6FB]"
                  : "border-transparent"
              }`}
            >
              <Wallet size={21} className="text-[#4A0E4E]" />
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-[#241C26]">
                  Campus Ride Wallet
                </p>
                <p className="text-xs text-gray-400">
                  Pay using your wallet balance
                </p>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 ${
                paymentMethod === "wallet"
                  ? "border-[#4A0E4E] bg-[#4A0E4E]"
                  : "border-gray-300"
              }`} />
            </button>

            <button
              onClick={() => setPaymentMethod("card")}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border ${
                paymentMethod === "card"
                  ? "border-[#4A0E4E] bg-[#FAF6FB]"
                  : "border-transparent"
              }`}
            >
              <CreditCard size={21} className="text-[#4A0E4E]" />
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-[#241C26]">
                  Card / Online payment
                </p>
                <p className="text-xs text-gray-400">
                  Pay securely online
                </p>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 ${
                paymentMethod === "card"
                  ? "border-[#4A0E4E] bg-[#4A0E4E]"
                  : "border-gray-300"
              }`} />
            </button>
          </div>
        </section>

        <div className="flex items-center gap-2 text-xs text-gray-500 mt-5">
          <ShieldCheck size={16} className="text-[#20948B]" />
          Your ride details are only shared with your assigned driver.
        </div>
      </main>

      {/* Bottom action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-4 z-40">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={handleContinue}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#4A0E4E] hover:bg-[#7A3A7D] text-white font-semibold transition"
          >
            Continue
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
    </div>
  );
}
