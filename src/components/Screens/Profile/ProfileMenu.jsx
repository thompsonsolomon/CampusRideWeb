
import React from "react";
import { FaChevronRight } from "react-icons/fa";

export default function ProfileMenu({
  icon: Icon,
  title,
  description,
  onClick,
  danger = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-3 py-4 text-left group"
    >
      <div
        className={`w-[42px] h-[42px] rounded-[13px] flex items-center justify-center shrink-0 ${
          danger ? "bg-red-50" : "bg-[#F3E9FA]"
        }`}
      >
        <Icon
          className={`text-[15px] ${
            danger ? "text-red-500" : "text-[#7A3A7D]"
          }`}
        />
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`text-[12px] font-bold ${
            danger ? "text-red-600" : "text-[#241C26]"
          }`}
        >
          {title}
        </p>
        {description && (
          <p className="text-[10px] text-gray-400 mt-1">
            {description}
          </p>
        )}
      </div>

      <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-[#7A3A7D] transition shrink-0" />
    </button>
  );
}
