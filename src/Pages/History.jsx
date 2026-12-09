
import React, { useState } from "react";
import { FaCarSide, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import HistoryFilter from "../components/Screens/History/HistoryFilter";
import HistoryCard from "../components/Screens/History/HistoryCard";
import ResponsiveHeader from "../components/common/ResponsiveHeader";

import { DummyHistory } from "../data";
import HistoryHeader from "../components/Screens/History/HistoryTop";

const RIDES_PER_PAGE = 5;

function History() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter rides
  const filteredRides =
    activeFilter === "All"
      ? DummyHistory
      : DummyHistory.filter(
          (ride) => ride.status === activeFilter
        );

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredRides.length / RIDES_PER_PAGE
  );

  const startIndex = (currentPage - 1) * RIDES_PER_PAGE;

  const currentRides = filteredRides.slice(
    startIndex,
    startIndex + RIDES_PER_PAGE
  );

  // Change filter and reset pagination
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FDFBFE]">

      {/* 1. History Header */}
      <HistoryHeader />

      <main className="w-full max-w-[700px] mx-auto px-5 pt-6 pb-[130px]">

        {/* 2. History Filters */}
        <HistoryFilter
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
        />

        {/* 3. Ride History */}
        <section className="w-full mt-6">

          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-[17px] font-bold text-[#241C26]">
                {activeFilter === "All"
                  ? "Recent Rides"
                  : `${activeFilter} Rides`}
              </h2>

              <p className="text-[11px] text-gray-400 mt-0.5">
                Your ride activity
              </p>
            </div>

            <span className="text-[11px] font-semibold text-[#4A0E4E] bg-[#F3E9FA] px-3 py-1.5 rounded-full">
              {filteredRides.length} rides
            </span>
          </div>

          {/* Ride Cards */}
          {filteredRides.length > 0 ? (
            <div className="flex flex-col w-full gap-3">
              <HistoryCard rides={currentRides} />
            </div>
          ) : (

            /* 4. Empty State */
            <div className="w-full bg-[#F8F4FA] rounded-[22px] px-5 py-12 flex flex-col items-center text-center">

              <div className="w-[75px] h-[75px] rounded-full bg-[#F3E9FA] flex items-center justify-center mb-4">
                <FaCarSide className="text-[30px] text-[#7A3A7D]" />
              </div>

              <h3 className="text-[16px] font-bold text-[#241C26]">
                No {activeFilter.toLowerCase()} rides yet
              </h3>

              <p className="text-[12px] text-gray-500 max-w-[230px] mt-2 leading-relaxed">
                You don't have any rides in this category. Your ride
                activity will appear here.
              </p>

              <button
                onClick={() => handleFilterChange("All")}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#4A0E4E] text-white text-[11px] font-semibold active:scale-95 transition"
              >
                View All Rides
              </button>
            </div>
          )}

          {/* 5. Pagination */}
          {totalPages > 1 && (
            <div className="mt-7 flex flex-col items-center gap-4">

              <p className="text-[11px] text-gray-400">
                Showing {startIndex + 1}–{Math.min(
                  startIndex + RIDES_PER_PAGE,
                  filteredRides.length
                )} of {filteredRides.length} rides
              </p>

              <div className="flex items-center justify-center gap-2">

                {/* Previous */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                  className="w-9 h-9 rounded-full border border-[#EADDEE] flex items-center justify-center text-[#4A0E4E] disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <FaChevronLeft className="text-[11px]" />
                </button>

                {/* Page Numbers */}
                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    aria-label={`Page ${page}`}
                    aria-current={
                      currentPage === page ? "page" : undefined
                    }
                    className={`w-9 h-9 rounded-full text-[12px] font-bold transition ${
                      currentPage === page
                        ? "bg-[#4A0E4E] text-white shadow-sm"
                        : "bg-[#F3E9FA] text-[#4A0E4E] hover:bg-[#EAD9F2]"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                  className="w-9 h-9 rounded-full border border-[#EADDEE] flex items-center justify-center text-[#4A0E4E] disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <FaChevronRight className="text-[11px]" />
                </button>

              </div>
            </div>
          )}

        </section>
      </main>

      {/* 6. Bottom Navigation */}
      <ResponsiveHeader />

    </div>
  );
}

export default History;
