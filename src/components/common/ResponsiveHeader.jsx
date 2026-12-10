
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHome,
  FaCarSide,
  FaWallet,
  FaUser,
  FaCog,
} from "react-icons/fa";

import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../../Helpers/firebase";

const studentNav = [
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

const driverNav = [
  {
    name: "Home",
    path: "/driver",
    icon: FaHome,
    end: true,
  },
  {
    name: "My Trips",
    path: "/driver/trips",
    icon: FaCarSide,
  },
  {
    name: "Wallet",
    path: "/driver/wallet",
    icon: FaWallet,
  },
  {
    name: "Settings",
    path: "/driver/settings",
    icon: FaCog,
  },
];

export default function ResponsiveHeader() {
  const [accountType, setAccountType] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeUser = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (unsubscribeUser) {
        unsubscribeUser();
        unsubscribeUser = null;
      }

      if (!currentUser) {
        setAccountType(null);
        setLoading(false);
        return;
      }

      setLoading(true);

      const userRef = doc(db, "users", currentUser.uid);

      unsubscribeUser = onSnapshot(
        userRef,
        (snapshot) => {
          if (snapshot.exists()) {
            setAccountType(snapshot.data().accountType || "student");
          } else {
            setAccountType("student");
          }

          setLoading(false);
        },
        (error) => {
          console.error("Error fetching account type:", error);
          setLoading(false);
        }
      );
    });

    return () => {
      unsubscribeAuth();

      if (unsubscribeUser) {
        unsubscribeUser();
      }
    };
  }, []);

  // Avoid displaying the wrong navigation while fetching.
  if (loading || !accountType) return null;

  const navItems =
    accountType === "driver" ? driverNav : studentNav;

  return (
    <header className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)]">
      <nav
        aria-label="Main navigation"
        className="pointer-events-auto mx-auto flex h-[76px] w-full max-w-[440px] items-center justify-around rounded-full border border-[#7A3A7D]/30 bg-[#241C26] px-2 shadow-[0_8px_30px_rgba(74,14,78,0.22)]"
      >
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              aria-label={item.name}
              className="relative flex h-full flex-1 items-center justify-center outline-none"
            >
              {({ isActive }) => (
                <motion.div
                  className="relative flex h-full w-full flex-col items-center justify-center gap-1"
                  whileTap={{ scale: 0.92 }}
                >
                  <div className="relative flex items-center justify-center">
                    {isActive && (
                      <motion.div
                        layoutId="campus-nav-active"
                        className="absolute h-[43px] w-[43px] rounded-full border border-[#7A3A7D]/60 bg-[#4A0E4E] shadow-[0_3px_12px_rgba(74,14,78,0.4)]"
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
