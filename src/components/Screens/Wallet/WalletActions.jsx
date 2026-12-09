
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaCreditCard, FaTimes } from "react-icons/fa";

function WalletActions() {
  const navigate = useNavigate();
  const [showFundingInfo, setShowFundingInfo] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 gap-3 px-4 py-5 sm:grid-cols-2 sm:px-6">
        <button
          onClick={() => setShowFundingInfo(true)}
          className="flex items-center justify-center gap-3 rounded-full bg-[#4A0E4E] px-5 py-4 font-semibold text-white transition hover:bg-[#3D0B42] active:scale-[0.98]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#4A0E4E]">
            <FaPlus />
          </span>
          Add Money
        </button>

        <button
          onClick={() => navigate("/payment-methods")}
          className="flex items-center justify-center gap-3 rounded-full border-2 border-[#7A3A7D] bg-white px-5 py-4 font-semibold text-[#4A0E4E] transition hover:bg-[#F8F0F9] active:scale-[0.98]"
        >
          <FaCreditCard className="text-xl" />
          Payment Methods
        </button>
      </div>

      {showFundingInfo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={() => setShowFundingInfo(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0E5F4] text-xl text-[#4A0E4E]">
                <FaCreditCard />
              </div>

              <button
                onClick={() => setShowFundingInfo(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
              >
                <FaTimes />
              </button>
            </div>

            <h3 className="text-xl font-bold text-[#241C26]">
              Fund your wallet
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Wallet funding will be available once our secure payment gateway
              is connected. You'll then be able to add money and pay for your
              campus rides directly from your wallet.
            </p>

            <button
              onClick={() => setShowFundingInfo(false)}
              className="mt-6 w-full rounded-xl bg-[#4A0E4E] py-3 font-semibold text-white transition hover:bg-[#3D0B42]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default WalletActions;
