
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaFlag,
  FaCheckCircle,
} from "react-icons/fa";

import MapImg from "../../../assets/images/smallmap.png";

export default function RecentRide() {
  const navigate = useNavigate();

  const ride = {
    pickup: "Main Campus",
    destination: "University Library",
    date: "16 July 2023",
    rider: "Jane Cooper",
    distance: "5.2 km",
    paymentStatus: "Paid",
  };

  return (
    <section className="w-full px-5 mt-5 pb-3">
      {/* Heading */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[16px] font-bold text-[#241C26]">
          Recent Rides
        </h2>

        <button
          onClick={() => navigate("/my-rides")}
          className="text-[11px] font-semibold text-[#4A0E4E]"
        >
          See all
        </button>
      </div>

      {/* Compact Ride Card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full bg-white rounded-[18px] p-3 shadow-sm border border-gray-100"
      >
        <div className="flex items-center gap-3">
          {/* Map */}
          <img
            src={MapImg}
            alt="Ride route map"
            className="w-[62px] h-[62px] rounded-[12px] object-cover shrink-0"
          />

          {/* Route */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#7A3A7D] text-[11px] shrink-0" />
              <p className="text-[11px] font-semibold text-[#241C26] truncate">
                {ride.pickup}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <FaFlag className="text-[#7A3A7D] text-[11px] shrink-0" />
              <p className="text-[11px] font-semibold text-[#241C26] truncate">
                {ride.destination}
              </p>
            </div>
          </div>

          {/* Payment Status */}
          <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full shrink-0">
            <FaCheckCircle className="text-green-600 text-[9px]" />
            <span className="text-[9px] font-bold text-green-700">
              Paid
            </span>
          </div>
        </div>

        {/* Bottom Information */}
        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-gray-100">
          <div>
            <p className="text-[10px] text-gray-400">
              {ride.date}
            </p>
            <p className="text-[10px] font-semibold text-[#241C26] mt-0.5">
              {ride.distance} · {ride.rider}
            </p>
          </div>

          <button
            onClick={() => navigate("/my-rides")}
            className="flex items-center gap-1.5 text-[10px] font-bold text-[#4A0E4E]"
          >
            Details
            <FaArrowRight className="text-[9px]" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
