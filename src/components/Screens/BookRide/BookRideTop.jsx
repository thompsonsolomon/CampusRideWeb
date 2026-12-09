import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { MapPinned } from "lucide-react";

export default function BookRideTop() {
  const navigate = useNavigate();

  return (
    <header className="pt-5 sm:pt-7 pb-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-11 h-11 rounded-xl bg-white border border-[#EEE8F0] text-[#4A0E4E] flex items-center justify-center hover:bg-[#F3E9FA] transition"
            aria-label="Go back"
          >
            <FaArrowLeft size={15} />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#241C26]">
              Book a Ride
            </h1>

            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Choose where your journey begins and ends.
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-[#F3E9FA] text-[#4A0E4E] px-3 py-2 rounded-full">
          <MapPinned size={15} />
          <span className="text-xs font-semibold">
            Campus Ride
          </span>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <div className="h-1 flex-1 rounded-full bg-[#4A0E4E]" />
        <div className="h-1 flex-1 rounded-full bg-[#EAE1ED]" />
        <div className="h-1 flex-1 rounded-full bg-[#EAE1ED]" />
      </div>

      <div className="flex justify-between mt-2 text-[10px] sm:text-xs">
        <span className="font-semibold text-[#4A0E4E]">
          Locations
        </span>
        <span className="text-gray-400">Ride options</span>
        <span className="text-gray-400">Confirmation</span>
      </div>
    </header>
  );
}