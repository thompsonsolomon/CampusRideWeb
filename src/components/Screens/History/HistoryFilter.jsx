
import React from "react";

const filters = ["All", "Completed", "Cancelled", "Upcoming"];

function HistoryFilter({ activeFilter, onFilterChange }) {
  return (
    <div className="w-full overflow-x-auto hide-scrollbar">
      <div className="flex items-center gap-2.5 min-w-max">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;

          return (
            <button
              key={filter}
              onClick={() => onFilterChange(filter)}
              className={`px-5 py-2.5 rounded-full text-[12px] font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-[#4A0E4E] text-white shadow-sm"
                  : "bg-[#F3E9FA] text-[#241C26] hover:bg-[#EAD9F2]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default HistoryFilter;
