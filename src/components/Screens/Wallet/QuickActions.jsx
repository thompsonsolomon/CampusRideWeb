
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCarSide,
  FaHistory,
  FaReceipt,
  FaHeadset,
} from "react-icons/fa";

function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      label: "Book a Ride",
      icon: <FaCarSide />,
      action: () => navigate("/"),
    },
    {
      label: "View History",
      icon: <FaHistory />,
      action: () => navigate("/history"),
    },
    {
      label: "Get Receipt",
      icon: <FaReceipt />,
      action: () => navigate("/history"),
    },
    {
      label: "Need Help?",
      icon: <FaHeadset />,
      action: () => navigate("/support"),
    },
  ];

  return (
    <div className="mx-4 mb-8 grid grid-cols-4 divide-x divide-[#DCC8DF] rounded-2xl bg-[#F0E5F4] px-1 py-5 sm:mx-6">
      {actions.map((item) => (
        <button
          key={item.label}
          onClick={item.action}
          className="flex min-w-0 flex-col items-center justify-center gap-2 px-1 text-center text-[#4A0E4E] transition hover:opacity-70"
        >
          <span className="text-xl sm:text-2xl">{item.icon}</span>

          <span className="text-[10px] font-medium sm:text-xs">
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
}

export default QuickActions;
