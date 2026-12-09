
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  MapPin,
  Star,
  Home,
  Clock3,
  Wallet,
  ArrowRight,
  CarFront,
} from "lucide-react";

export default function RideCompleted() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    pickup,
    destination,
    rideType,
    paymentMethod,
    estimatedFare,
  } = location.state || {};

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const getLocationName = (place) =>
    typeof place === "string"
      ? place
      : place?.name ||
        place?.description ||
        place?.formatted_address ||
        "Selected location";

  const handleSubmitRating = () => {
    // Rating will be saved to Firebase when backend functionality is connected.
    navigate("/my-rides");
  };

  if (!pickup || !destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-xl font-bold text-[#241C26]">
          Ride details unavailable
        </h2>
        <p className="text-sm text-gray-500 mt-2 mb-6">
          We couldn't find the details for this completed ride.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-[#4A0E4E] text-white px-6 py-3 rounded-xl font-semibold"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F4FA] px-4 py-8">
      <main className="max-w-lg mx-auto">

        {/* Success header */}
        <section className="text-center pt-4 pb-7">
          <div className="w-20 h-20 mx-auto rounded-full bg-[#E8F6EF] flex items-center justify-center mb-5">
            <CheckCircle2 size={44} className="text-[#20948B]" />
          </div>

          <h1 className="text-2xl font-bold text-[#241C26]">
            Ride completed!
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            You've arrived at your destination. Thank you for riding with us.
          </p>
        </section>

        {/* Fare summary */}
        <section className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
          <p className="text-sm text-gray-500 text-center">
            Final fare
          </p>

          <h2 className="text-3xl font-bold text-[#4A0E4E] text-center mt-2">
            {estimatedFare || "Awaiting final fare"}
          </h2>

          <div className="border-t border-dashed border-gray-200 mt-5 pt-4 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 flex items-center gap-2">
                <CarFront size={17} />
                Ride type
              </span>
              <span className="font-semibold capitalize">
                {rideType || "Private"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 flex items-center gap-2">
                <Wallet size={17} />
                Payment method
              </span>
              <span className="font-semibold capitalize">
                {paymentMethod || "Wallet"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 flex items-center gap-2">
                <Clock3 size={17} />
                Ride status
              </span>
              <span className="font-semibold text-[#20948B]">
                Completed
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-400 text-center mt-4">
            Payment status will be confirmed when payment processing is connected.
          </p>
        </section>

        {/* Route summary */}
        <section className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
          <h3 className="font-bold mb-4">Trip summary</h3>

          <div className="flex gap-3">
            <div className="flex flex-col items-center pt-1">
              <span className="w-3 h-3 rounded-full border-[3px] border-[#20948B]" />
              <span className="w-px h-12 border-l border-dashed border-gray-300" />
              <span className="w-3 h-3 rounded-sm bg-[#4A0E4E]" />
            </div>

            <div className="flex-1 space-y-5">
              <div>
                <p className="text-xs text-gray-400 mb-1">Pickup</p>
                <p className="text-sm font-semibold">
                  {getLocationName(pickup)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Destination</p>
                <p className="text-sm font-semibold">
                  {getLocationName(destination)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Driver rating */}
        <section className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-5">
          <div className="text-center">
            <div className="w-14 h-14 rounded-full bg-[#F3E9FA] mx-auto flex items-center justify-center mb-3">
              <CarFront size={26} className="text-[#4A0E4E]" />
            </div>

            <h3 className="font-bold">How was your ride?</h3>
            <p className="text-sm text-gray-500 mt-1">
              Rate your driver and share your experience.
            </p>

            <div className="flex justify-center gap-3 mt-5">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  onClick={() => setRating(value)}
                  aria-label={`Rate ${value} stars`}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    size={30}
                    className={
                      value <= rating
                        ? "fill-[#F5B82E] text-[#F5B82E]"
                        : "text-gray-300"
                    }
                  />
                </button>
              ))}
            </div>

            <p className="text-xs text-gray-400 mt-2">
              {rating === 0
                ? "Tap a star to rate your experience"
                : `You rated this ride ${rating} out of 5`}
            </p>
          </div>

          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Tell us about your experience (optional)"
            rows={3}
            className="w-full mt-5 p-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#7A3A7D] resize-none"
          />

          <button
            onClick={handleSubmitRating}
            disabled={rating === 0}
            className="w-full mt-4 bg-[#4A0E4E] text-white py-3.5 rounded-xl font-semibold disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            Submit rating
            <ArrowRight size={17} />
          </button>
        </section>

        {/* Home */}
        <button
          onClick={() => navigate("/")}
          className="w-full bg-white border border-gray-200 text-[#4A0E4E] py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2"
        >
          <Home size={18} />
          Back to Home
        </button>

      </main>
    </div>
  );
}
