
import { motion } from "framer-motion";
import { ArrowRight, Flag, MapPin } from "lucide-react";
import { FaFlag, FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function UpcomingRide() {
 const navigate = useNavigate();

 const ride = {
  label: "Upcoming Ride",
  date: "Today • 10:30 AM",
  pickup: "Main Campus",
  destination: "Library",
 };

 return (
  <section className="w-full px-5 mt-6">
   <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="relative w-full rounded-[22px] p-4 bg-[#F3E9FA] shadow-sm overflow-hidden"
   >
    <div className="flex items-start justify-between">
     <div>
      <span className="inline-block bg-[#4A0E4E] text-white text-[11px] font-semibold px-3.5 py-1 rounded-full">
       {ride.label}
      </span>

      <h3 className="mt-2.5 text-[17px] font-bold text-[#241C26] tracking-tight">
       {ride.date}
      </h3>
     </div>

     <img
      src="/upcoming-ride.png"
      alt="Upcoming ride calendar"
      className="w-[82px] h-[74px] object-contain -mt-1 -mr-1 shrink-0 pointer-events-none"
     />
    </div>

    <div className="mt-2 flex items-end justify-between gap-3">
     <div className="space-y-1.5 min-w-0">
      <div className="flex items-center gap-2">
       <FaMapMarkerAlt className="text-[#7A3A7D] text-[14px] shrink-0" />
       <span className="text-[13px] font-medium text-[#241C26] truncate">
        {ride.pickup}
       </span>
      </div>

      <div className="flex items-center gap-2">
       <FaFlag className="text-[#7A3A7D] text-[14px] shrink-0" />
       <span className="text-[13px] font-medium text-[#241C26] truncate">
        {ride.destination}
       </span>
      </div>
     </div>

     <button
      onClick={() => navigate("/my-rides")}
      className="shrink-0 flex items-center gap-1.5 bg-[#DCC4EC] hover:bg-[#CEAFE3] active:scale-95 transition text-[#4A0E4E] text-[12px] font-semibold px-3.5 py-2 rounded-full"
     >
      <span>View Details</span>
      <ArrowRight size={14} />
     </button>
    </div>
   </motion.div>
  </section>
 );
}
