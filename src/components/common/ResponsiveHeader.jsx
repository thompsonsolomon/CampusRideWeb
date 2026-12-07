
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHome,
  FaCarSide,
  FaWallet,
  FaUser,
} from "react-icons/fa";

const navItems = [
  {
    name: "Home",
    path: "/",
    icon: FaHome,
    end: true,
  },
  {
    name: "My Rides",
    path: "/history",
    icon: FaCarSide,
  },
  {
    name: "Wallet",
    path: "/wallet",
    icon: FaWallet,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: FaUser,
  },
];

export default function ResponsiveHeader() {
  return (
    <header className="fixed bottom-0 left-0 right-0 z-50 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] pointer-events-none">
      <nav
        aria-label="Main navigation"
        className="pointer-events-auto mx-auto w-full max-w-[440px] h-[76px] bg-[#241C26] rounded-full flex items-center justify-around px-2 shadow-[0_8px_30px_rgba(74,14,78,0.22)] border border-[#7A3A7D]/30"
      >
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              aria-label={item.name}
              className="relative flex-1 h-full flex items-center justify-center outline-none"
            >
              {({ isActive }) => (
                <motion.div
                  className="relative flex flex-col items-center justify-center gap-1 w-full h-full"
                  whileTap={{ scale: 0.92 }}
                >
                  {/* Active Icon Background */}
                  <div className="relative flex items-center justify-center">
                    {isActive && (
                      <motion.div
                        layoutId="campus-nav-active"
                        className="absolute w-[43px] h-[43px] rounded-full bg-[#4A0E4E] border border-[#7A3A7D]/60 shadow-[0_3px_12px_rgba(74,14,78,0.4)]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}

                    <Icon
                      className={`relative z-10 text-[19px] transition-colors duration-200 ${
                        isActive
                          ? "text-white"
                          : "text-[#BDB6BF]"
                      }`}
                    />
                  </div>

                  {/* Navigation Label */}
                  <motion.span
                    animate={{
                      color: isActive ? "#FFFFFF" : "#BDB6BF",
                      opacity: isActive ? 1 : 0.75,
                      y: isActive ? 0 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                    className={`text-[10px] leading-none tracking-wide ${
                      isActive ? "font-bold" : "font-medium"
                    }`}
                  >
                    {item.name}
                  </motion.span>
                </motion.div>
              )}
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}
