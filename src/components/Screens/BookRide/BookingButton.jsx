import { ArrowRight, MapPin } from "lucide-react";

export default function BookingButton({
  pickup,
  destination,
  onContinue,
}) {
  const isValid = Boolean(
    pickup?.latitude != null &&
    pickup?.longitude != null &&
    destination?.latitude != null &&
    destination?.longitude != null
  );

  return (
    <div className="fixed inset-x-0 bottom-[76px] z-40 md:static md:bottom-auto md:inset-auto md:z-auto md:mt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:px-0">
        <div className="bg-white/95 backdrop-blur-lg border border-[#EEE8F0] shadow-[0_-5px_25px_rgba(36,28,38,0.07)] md:shadow-none md:border-0 md:bg-transparent rounded-t-2xl md:rounded-none p-3 md:p-0">
          <button
            type="button"
            disabled={!isValid}
            onClick={onContinue}
            className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold text-sm transition-all ${
              isValid
                ? "bg-[#4A0E4E] text-white hover:bg-[#603064] active:scale-[0.99] shadow-lg shadow-[#4A0E4E]/15"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <MapPin size={17} />

            {isValid ? "Continue to ride options" : "Select pickup and destination"}

            <ArrowRight size={17} />
          </button>

          <p className="text-center text-[10px] text-gray-400 mt-2">
            {isValid
              ? "Review available rides and estimated fares next."
              : "Choose both locations to continue."}
          </p>
        </div>
      </div>
    </div>
  );
}