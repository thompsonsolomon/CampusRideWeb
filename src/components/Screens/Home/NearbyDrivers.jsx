import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaStar } from "react-icons/fa";

const drivers = [
  {
    id: 1,
    name: "David Adeyemi",
    avatar: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=150&q=80",
    rating: "4.9",
    rides: "120 rides",
    eta: "2 min",
    distance: "0.8 km",
    online: true,
  },
  {
    id: 2,
    name: "Tolu Okafor",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=150&q=80",
    rating: "4.8",
    rides: "95 rides",
    eta: "3 min",
    distance: "1.1 km",
    online: true,
  },
];

export default function NearbyDrivers() {
  const navigate = useNavigate();

  return (
    <section className="w-full px-5 mt-6 pb-6">
      {/* Section Heading */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[17px] font-bold text-[#241C26]">
          Nearby Drivers
        </h2>

        <button
          onClick={() => navigate("/nearby-drivers")}
          className="flex items-center gap-1 text-[13px] font-semibold text-[#4A0E4E] hover:opacity-80 transition"
        >
          <span>See all</span>
          <FaArrowRight className="text-[11px]" />
        </button>
      </div>

      {/* Unified Driver List Card */}
      <div className="w-full bg-white rounded-[20px] px-4 py-1 shadow-sm border border-[#F2EAF7]">
        {drivers.map((driver, index) => (
          <motion.div
            key={driver.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.08 }}
            className={`py-3.5 flex items-center gap-3 ${
              index !== drivers.length - 1 ? "border-b border-[#F3EDF7]" : ""
            }`}
          >
            {/* Profile Avatar with Online Status Dot */}
            <div className="relative w-[50px] h-[50px] shrink-0">
              <img
                src={driver.avatar}
                alt={driver.name}
                className="w-full h-full rounded-full object-cover bg-[#F3E9FA]"
              />
              {driver.online && (
                <span
                  aria-label="Online"
                  className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#22C55E] ring-2 ring-white"
                />
              )}
            </div>

            {/* Driver Name & Rating */}
            <div className="flex-1 min-w-0">
              <h3 className="text-[14px] font-bold text-[#241C26] truncate">
                {driver.name}
              </h3>

              <div className="flex items-center gap-1 mt-1">
                <FaStar className="text-[#FACC15] text-[12px] shrink-0" />
                <span className="text-[12px] font-semibold text-[#241C26]">
                  {driver.rating}
                </span>
                <span className="text-[12px] text-gray-500 truncate">
                  ({driver.rides})
                </span>
              </div>
            </div>

            {/* ETA & Distance */}
            <div className="text-right shrink-0 mr-1">
              <p className="text-[13px] font-bold text-[#241C26]">
                {driver.eta}
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {driver.distance}
              </p>
            </div>

            {/* Book Pill CTA */}
            <button
              onClick={() => navigate("/book-ride")}
              className="shrink-0 bg-[#4A0E4E] hover:bg-[#3a0a3d] active:scale-95 transition text-white text-[12px] font-semibold px-4 py-2 rounded-full"
            >
              Book
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}