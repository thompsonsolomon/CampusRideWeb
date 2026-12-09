
import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaWallet } from "react-icons/fa";

function WalletBalance() {
  const [showBalance, setShowBalance] = useState(true);

  // Sample balance for the UI
  const balance = 3750;

  const formattedBalance = `₦${balance.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  return (
    <div className="px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3D0B42] via-[#4A0E4E] to-[#7A3A7D] p-5 text-white shadow-lg sm:p-7">
        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5" />
        <div className="absolute -bottom-24 right-20 h-48 w-48 rounded-full bg-white/5" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <p className="text-sm font-medium text-white/80 sm:text-base">
              Available Balance
            </p>

            <button
              onClick={() => setShowBalance(!showBalance)}
              className="text-white/80 transition hover:text-white"
              aria-label={showBalance ? "Hide balance" : "Show balance"}
            >
              {showBalance ? <FaEye /> : <FaEyeSlash />}
            </button>
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            {showBalance ? formattedBalance : "₦ ••••••"}
          </h2>

          <p className="mt-4 text-sm text-white/70">
            Keep riding with Campus Ride!
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-5 right-6 text-6xl text-white/10 sm:text-7xl">
          <FaWallet />
        </div>
      </div>
    </div>
  );
}

export default WalletBalance;
