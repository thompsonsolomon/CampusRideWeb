
import React from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaFlag,
  FaCalendarAlt,
  FaClock,
  FaRoute,
  FaUser,
  FaStar,
  FaCarSide,
  FaCreditCard,
  FaCheckCircle,
  FaPhoneAlt,
  FaShieldAlt,
  FaRedoAlt,
  FaTimesCircle,
} from "react-icons/fa";

import MapImg from "../../../assets/images/smallmap.png";
import { DummyHistory } from "../../../data";

export default function RideDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // Use the ride passed through navigation, or find it using the URL ID.
  const ride =
    location.state?.ride ||
    DummyHistory.find((item) => String(item.id) === String(id)) ||
    DummyHistory[0];

  // Sample details for the UI until real driver and payment data are connected.
  const driver = {
    name: "Michael Johnson",
    rating: "4.9",
    vehicle: "Toyota Corolla",
    plateNumber: "ABC 123 XY",
    phone: "+234 800 000 0000",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=150&q=80",
  };

  const fare = "₦2,500";
  const paymentMethod = "Wallet";
  const isCompleted = ride.status === "Completed";
  const isCancelled = ride.status === "Cancelled";
  const isUpcoming = ride.status === "Upcoming";

  const statusStyles = isCompleted
    ? "bg-green-50 text-green-700"
    : isCancelled
    ? "bg-red-50 text-red-600"
    : "bg-[#F3E9FA] text-[#4A0E4E]";

  const handleBookAgain = () => {
    navigate("/book-ride");
  };

  const handleCancelRide = () => {
    // Connect this action to your ride cancellation logic later.
    alert("Ride cancellation will be available once booking is connected.");
  };

  return (
    <div className="w-full min-h-screen bg-[#FDFBFE] pb-[110px]">
      {/* Header */}
      <header className="w-full bg-[#F8F1FC] px-5 pt-5 pb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#4A0E4E] shadow-sm active:scale-95 transition"
          >
            <FaArrowLeft />
          </button>

          <h1 className="text-[16px] font-bold text-[#241C26]">
            Ride Details
          </h1>

          <div className="w-11 h-11" />
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-[#7A3A7D] font-medium">
              Ride reference
            </p>
            <h2 className="text-[21px] font-extrabold text-[#241C26] mt-1">
              #{ride.id}
            </h2>
          </div>

          <span
            className={`px-3 py-2 rounded-full text-[10px] font-bold ${statusStyles}`}
          >
            {ride.status}
          </span>
        </div>
      </header>

      <main className="w-full max-w-[700px] mx-auto px-5 pt-5 space-y-5">

        {/* Route Map */}
        <section className="w-full bg-white rounded-[20px] overflow-hidden border border-[#F0E8F3] shadow-sm">
          <div className="relative w-full h-[190px]">
            <img
              src={MapImg}
              alt="Ride route map"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />

            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-2 flex items-center gap-2 shadow-sm">
              <FaRoute className="text-[#4A0E4E] text-xs" />
              <span className="text-[11px] font-bold text-[#241C26]">
                {ride.distance}
              </span>
            </div>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F3E9FA] flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="text-[#7A3A7D] text-sm" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] text-gray-400 mb-1">Pickup location</p>
                <p className="text-[13px] font-bold text-[#241C26]">
                  {ride.from}
                </p>
              </div>
            </div>

            <div className="ml-4 h-4 border-l-2 border-dashed border-[#DCC4E5]" />

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F3E9FA] flex items-center justify-center shrink-0">
                <FaFlag className="text-[#7A3A7D] text-sm" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] text-gray-400 mb-1">
                  Destination
                </p>
                <p className="text-[13px] font-bold text-[#241C26]">
                  {ride.to}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trip Information */}
        <section className="w-full">
          <h3 className="text-[15px] font-bold text-[#241C26] mb-3">
            Trip Information
          </h3>

          <div className="bg-white rounded-[18px] border border-[#F0E8F3] p-4 grid grid-cols-2 gap-y-5">
            <div className="flex items-start gap-2.5">
              <FaCalendarAlt className="text-[#7A3A7D] text-sm mt-0.5" />
              <div>
                <p className="text-[10px] text-gray-400 mb-1">Date</p>
                <p className="text-[11px] font-semibold text-[#241C26]">
                  {ride.dateTime.split(",")[0]}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <FaClock className="text-[#7A3A7D] text-sm mt-0.5" />
              <div>
                <p className="text-[10px] text-gray-400 mb-1">Time</p>
                <p className="text-[11px] font-semibold text-[#241C26]">
                  {ride.dateTime.split(",").slice(1).join(",").trim() || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <FaRoute className="text-[#7A3A7D] text-sm mt-0.5" />
              <div>
                <p className="text-[10px] text-gray-400 mb-1">Distance</p>
                <p className="text-[11px] font-semibold text-[#241C26]">
                  {ride.distance}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <FaCarSide className="text-[#7A3A7D] text-sm mt-0.5" />
              <div>
                <p className="text-[10px] text-gray-400 mb-1">Ride type</p>
                <p className="text-[11px] font-semibold text-[#241C26]">
                  Campus Ride
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Driver Details */}
        {!isCancelled && (
          <section className="w-full">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[15px] font-bold text-[#241C26]">
                Driver Details
              </h3>
              <span className="text-[10px] text-[#7A3A7D] font-semibold">
                Verified driver
              </span>
            </div>

            <div className="bg-white rounded-[18px] border border-[#F0E8F3] p-4">
              <div className="flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-full bg-[#F3E9FA] flex items-center justify-center shrink-0">
                  {driver.image ? (
                    <img
                      src={driver.image}
                      alt={driver.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <FaUser className="text-[#7A3A7D] text-xl" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-[#241C26]">
                    {driver.name}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <FaStar className="text-yellow-500 text-[10px]" />
                    <span className="text-[10px] font-semibold text-[#241C26]">
                      {driver.rating}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      Driver rating
                    </span>
                  </div>
                </div>

                {isUpcoming && (
                  <button
                    onClick={() => window.location.href = `tel:${driver.phone}`}
                    aria-label="Call driver"
                    className="w-10 h-10 rounded-full bg-[#F3E9FA] text-[#4A0E4E] flex items-center justify-center"
                  >
                    <FaPhoneAlt className="text-sm" />
                  </button>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-400 mb-1">Vehicle</p>
                  <p className="text-[11px] font-semibold text-[#241C26]">
                    {driver.vehicle}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] text-gray-400 mb-1">
                    Plate number
                  </p>
                  <p className="text-[11px] font-bold text-[#4A0E4E]">
                    {driver.plateNumber}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 bg-[#F8F4FA] rounded-xl p-3">
                <FaShieldAlt className="text-[#7A3A7D] text-sm" />
                <p className="text-[10px] text-gray-500">
                  Always verify your driver's details before starting your ride.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Payment Summary */}
        <section className="w-full">
          <h3 className="text-[15px] font-bold text-[#241C26] mb-3">
            Payment Summary
          </h3>

          <div className="bg-white rounded-[18px] border border-[#F0E8F3] p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#F3E9FA] flex items-center justify-center">
                  <FaCreditCard className="text-[#7A3A7D] text-sm" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#241C26]">
                    {paymentMethod}
                  </p>
                  <p className="text-[10px] text-gray-400">
                    Payment method
                  </p>
                </div>
              </div>

              <span
                className={`text-[10px] font-bold ${
                  ride.paymentStatus === "Paid"
                    ? "text-green-600"
                    : ride.paymentStatus === "Refunded"
                    ? "text-blue-600"
                    : "text-orange-500"
                }`}
              >
                {ride.paymentStatus}
              </span>
            </div>

            <div className="border-t border-dashed border-[#EADDEE] pt-3 flex items-center justify-between">
              <span className="text-[12px] text-gray-500">Total fare</span>
              <span className="text-[19px] font-extrabold text-[#4A0E4E]">
                {fare}
              </span>
            </div>
          </div>
        </section>

        {/* Ride Actions */}
        <section className="w-full flex flex-col gap-3 pt-1">
          {isUpcoming ? (
            <>
              <button
                onClick={handleCancelRide}
                className="w-full py-3.5 rounded-full bg-[#4A0E4E] text-white text-[12px] font-bold active:scale-[0.98] transition"
              >
                Cancel Ride
              </button>
              <p className="text-[10px] text-center text-gray-400">
                Please review the cancellation policy before cancelling.
              </p>
            </>
          ) : (
            <button
              onClick={handleBookAgain}
              className="w-full py-3.5 rounded-full bg-[#4A0E4E] text-white text-[12px] font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition"
            >
              <FaRedoAlt />
              Book This Ride Again
            </button>
          )}

          {isCompleted && (
            <div className="flex items-center justify-center gap-2 text-green-600">
              <FaCheckCircle className="text-xs" />
              <span className="text-[10px] font-semibold">
                This ride was completed successfully
              </span>
            </div>
          )}

          {isCancelled && (
            <div className="flex items-center justify-center gap-2 text-red-500">
              <FaTimesCircle className="text-xs" />
              <span className="text-[10px] font-semibold">
                This ride was cancelled
              </span>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
