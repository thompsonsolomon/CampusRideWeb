
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "../../../contexts/AuthContext";

export default function Top() {
  const { user } = useAuth();

  const fullName =
    user?.displayName ||
    user?.firstName ||
    user?.lastName ||
    user?.email?.split("@")[0] ||
    "there";

  const userName = fullName.trim().split(/\s+/)[0].slice(0, 10);
  const initials = userName.charAt(0).toUpperCase();

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full px-5 pt-6 pb-3"
    >
      {/* Brand and actions */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2.5 group">
          <img
            src="/logoreverse.png"
            className="w-11 h-11 object-contain rounded-full transition-transform duration-300 group-hover:scale-105"
            alt="Campus Ride logo"
          />

          <h2 className="flex flex-col text-[#4A0E4E] font-extrabold tracking-tight leading-[1.1]">
            <span className="text-[19px]">Campus</span>
            <span className="text-[19px]">Ride</span>
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#4A0E4E] shadow-sm hover:bg-[#FAF5FB] transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </svg>

            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border border-white" />
          </button>

          {/* Profile */}
          <Link
            to="/profile"
            aria-label="Profile"
            className="w-11 h-11 rounded-full bg-[#4A0E4E] text-white font-bold text-sm flex items-center justify-center shadow-sm overflow-hidden"
          >
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              initials
            )}
          </Link>
        </div>
      </div>

      {/* Greeting */}
      <div>
        <h1 className="text-[18px] text-[#241C26] tracking-tight leading-[1.5]">
          Good morning,
          <br />
          <span className="text-[24px] font-extrabold leading-none">
            {userName}! 👋
          </span>
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Where are you heading today?
        </p>
      </div>
    </motion.header>
  );
}
