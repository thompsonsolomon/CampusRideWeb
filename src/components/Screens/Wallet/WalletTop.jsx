
import React from "react";
import { FaWallet, FaCarSide, FaChevronRight } from "react-icons/fa";

function Top() {
  return (
    <div className="flex items-center justify-between px-4 pt-7 pb-6 sm:px-6">
      <div>
        <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
          <FaCarSide className="text-[#4A0E4E]" />
          <span>Campus Ride</span>
          <FaChevronRight className="text-[9px]" />
          <span>Wallet</span>
        </div>

        <h1 className="text-2xl font-bold text-[#241C26] sm:text-3xl">
          My Wallet
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your balance and transactions.
        </p>
      </div>

      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F0E5F4] text-2xl text-[#4A0E4E] sm:h-16 sm:w-16">
        <FaWallet />
      </div>
    </div>
  );
}

export default Top;
