
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaReceipt } from "react-icons/fa";

function HistoryTop() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-4 px-4 pt-7 pb-6 sm:px-6">
      <button
        onClick={() => navigate("/wallet")}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3E9F5] text-[#4A0E4E] transition hover:bg-[#EADBED]"
        aria-label="Back to wallet"
      >
        <FaArrowLeft />
      </button>

      <div className="flex-1">
        <h1 className="text-2xl font-bold text-[#241C26] sm:text-3xl">
          Transaction History
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Track all your wallet activities.
        </p>
      </div>

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F0E5F4] text-xl text-[#4A0E4E]">
        <FaReceipt />
      </div>
    </div>
  );
}

export default HistoryTop;
