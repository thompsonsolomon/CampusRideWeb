import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaCar,
  FaUsers,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const actions = [
  { title: "Book a Ride", icon: FaCar, path: "/book-ride" },
  { title: "Join Ride", icon: FaUsers, path: "/join-ride" },
  { title: "Schedule Ride", icon: FaCalendarAlt, path: "/schedule-ride" },
  { title: "View Map", icon: FaMapMarkerAlt, path: "/map" },
];

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <section className="w-full px-5 mt-6">
      <div className="grid grid-cols-4 gap-2.5">
        {actions.map((action, index) => {
          const Icon = action.icon;

          return (
            <motion.button
              key={action.title}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate(action.path)}
              className="h-[88px] min-w-0 rounded-[21px] bg-[#F3E9FA] flex flex-col items-center justify-center gap-2 text-[#4A0E4E] hover:bg-[#EBDCF5] transition-colors"
            >
              <Icon className="text-[23px]" />

              <span className="text-[11px] font-semibold leading-tight text-center">
                {action.title}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
