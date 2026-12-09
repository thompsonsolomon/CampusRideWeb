import React from "react";
import { Calendar, ChevronRight, Flag, MapPin, Wallet } from "lucide-react";
import MapImg from "../../../assets/images/smallmap.png";
import { useNavigate } from "react-router-dom";

function HistoryCard({ rides = [], onSelectRide }) {
  if (!rides.length) return null;
  const navigate = useNavigate();

  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return {
          badge: "bg-[#E6F7EC] text-[#15803D]",
          dot: "bg-[#22C55E]",
        };
      case "Cancelled":
        return {
          badge: "bg-[#FEEBEB] text-[#DC2626]",
          dot: "bg-[#EF4444]",
        };
      case "Upcoming":
      default:
        return {
          badge: "bg-[#F3E8FB] text-[#7E22CE]",
          dot: "bg-[#9333EA]",
        };
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      {rides.map((ride) => {
        const statusStyle = getStatusStyle(ride.status);

        return (
          <section
            key={ride.id}
            onClick={() => {
              onSelectRide?.(ride);
              navigate(`/ride-details/${ride.id}`, { state: { ride } });
            }}
            className="w-full cursor-pointer rounded-[22px] border border-[#F1E8F6] bg-white p-3.5 shadow-[0_4px_16px_rgba(36,28,38,0.03)] transition active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              {/* Left Map Thumbnail */}
              <img
                src={ride.mapImage || MapImg}
                alt="Ride route map"
                loading="lazy"
                decoding="async"
                className="h-[78px] w-[78px] shrink-0 rounded-[16px] border border-[#F3ECF8] object-cover"
              />

              {/* Middle Details */}
              <div className="min-w-0 flex-1">
                {/* Pickup & Destination with dotted connector */}
                <div className="flex items-start justify-between gap-2">
                  <div className="relative min-w-0 flex-1 space-y-2">
                    {/* Vertical dotted connector */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[6.5px] top-[15px] h-[14px] border-l-[1.5px] border-dashed border-[#B794C6]"
                    />

                    {/* Pickup */}
                    <div className="flex items-center gap-2">
                      <MapPin
                        size={14}
                        strokeWidth={2.3}
                        className="shrink-0 text-[#4A0E4E]"
                      />
                      <p className="truncate text-[13.5px] font-bold text-[#241C26]">
                        {ride.from}
                      </p>
                    </div>

                    {/* Destination */}
                    <div className="flex items-center gap-2">
                      <Flag
                        size={14}
                        strokeWidth={2.3}
                        className="shrink-0 text-[#4A0E4E]"
                      />
                      <p className="truncate text-[13.5px] font-bold text-[#241C26]">
                        {ride.to}
                      </p>
                    </div>
                  </div>

                  {/* Status Pill Badge */}
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle.badge}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                    />
                    {ride.status}
                  </span>
                </div>

                {/* Bottom Meta Row: Date/Time | Fare + Right Chevron */}
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2 text-[11.5px] font-medium text-[#5E5263]">
                    <span className="flex items-center gap-1.5 truncate">
                      <Calendar
                        size={13}
                        strokeWidth={2}
                        className="shrink-0 text-[#6E5D73]"
                      />
                      <span className="truncate">{ride.dateTime}</span>
                    </span>

                    <span className="text-[#D4C6DA]">|</span>

                    <span className="flex shrink-0 items-center gap-1.5 font-semibold text-[#241C26]">
                      <Wallet
                        size={13}
                        strokeWidth={2}
                        className="shrink-0 text-[#6E5D73]"
                      />
                      <span>{ride.amount || ride.price || "₦1,200"}</span>
                    </span>
                  </div>

                  <ChevronRight
                    size={17}
                    strokeWidth={2.2}
                    className="shrink-0 text-[#241C26]"
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default HistoryCard;