
import React, { useState } from "react";
import {
  FaCarSide,
  FaMapMarkerAlt,
  FaFlag,
  FaCalendarAlt,
  FaClock,
  FaHistory,
  FaRoute,
  FaArrowRight,
} from "react-icons/fa";

const sampleRides = [
  {
    id: 1,
    pickup: "Student Hostel",
    destination: "University Library",
    date: "Today, Dec 8",
    time: "10:30 AM",
    fare: "₦1,500",
    status: "Ongoing",
    driver: "Ride in progress",
    type: "Bike",
  },
  {
    id: 2,
    pickup: "Main Campus Gate",
    destination: "Faculty of Science",
    date: "Tomorrow, Dec 9",
    time: "8:00 AM",
    fare: "₦1,200",
    status: "Upcoming",
    driver: "Driver not assigned",
    type: "Bike",
  },
  {
    id: 3,
    pickup: "University Library",
    destination: "Student Hostel",
    date: "Dec 6, 2026",
    time: "4:15 PM",
    fare: "₦1,500",
    status: "Completed",
    driver: "Ride completed",
    type: "Bike",
  },
  {
    id: 4,
    pickup: "Faculty of Engineering",
    destination: "Main Campus Gate",
    date: "Dec 5, 2026",
    time: "12:00 PM",
    fare: "₦1,000",
    status: "Completed",
    driver: "Ride completed",
    type: "Bike",
  },
];

const filters = ["All", "Upcoming", "Ongoing", "Completed"];

function MyRides() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredRides =
    activeFilter === "All"
      ? sampleRides
      : sampleRides.filter((ride) => ride.status === activeFilter);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Ongoing":
        return "bg-blue-50 text-blue-700";
      case "Upcoming":
        return "bg-purple-50 text-[#4A0E4E]";
      case "Completed":
        return "bg-green-50 text-green-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9FB] pb-28">
      <main className="mx-auto w-full max-w-5xl px-4 pt-7 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-7">
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <FaRoute className="text-[#7A3A7D]" />
            <span>Campus Ride</span>
            <FaArrowRight className="text-[10px]" />
            <span>My Rides</span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-[#241C26] sm:text-3xl">
                My Rides
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Keep track of your campus journeys.
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1E7F2] text-xl text-[#4A0E4E]">
              <FaCarSide />
            </div>
          </div>
        </div>

        {/* Ride Summary */}
        <div className="mb-7 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-3 sm:p-4">
            <p className="text-xs text-gray-500 sm:text-sm">Upcoming</p>
            <h2 className="mt-1 text-2xl font-bold text-[#4A0E4E]">
              {sampleRides.filter((ride) => ride.status === "Upcoming").length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-3 sm:p-4">
            <p className="text-xs text-gray-500 sm:text-sm">Ongoing</p>
            <h2 className="mt-1 text-2xl font-bold text-blue-600">
              {sampleRides.filter((ride) => ride.status === "Ongoing").length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-3 sm:p-4">
            <p className="text-xs text-gray-500 sm:text-sm">Completed</p>
            <h2 className="mt-1 text-2xl font-bold text-green-600">
              {sampleRides.filter((ride) => ride.status === "Completed").length}
            </h2>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-5">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#241C26]">Your journeys</h2>
            <span className="text-xs text-gray-400">
              {filteredRides.length} rides
            </span>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#4A0E4E] text-white shadow-sm"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-[#7A3A7D] hover:text-[#4A0E4E]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ride List */}
        <div className="space-y-4">
          {filteredRides.length > 0 ? (
            filteredRides.map((ride) => (
              <div
                key={ride.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <FaCalendarAlt className="text-[#7A3A7D]" />
                    <span>{ride.date}</span>
                    <span className="text-gray-300">•</span>
                    <FaClock className="text-[#7A3A7D]" />
                    <span>{ride.time}</span>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                      ride.status
                    )}`}
                  >
                    {ride.status}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5">
                  <div className="flex gap-3">
                    {/* Route Indicator */}
                    <div className="flex w-5 shrink-0 flex-col items-center pt-1">
                      <FaMapMarkerAlt className="text-base text-[#4A0E4E]" />
                      <div className="my-2 h-9 border-l-2 border-dashed border-gray-300" />
                      <FaFlag className="text-sm text-[#7A3A7D]" />
                    </div>

                    {/* Locations */}
                    <div className="min-w-0 flex-1 space-y-5">
                      <div>
                        <p className="mb-1 text-xs text-gray-400">PICKUP</p>
                        <h3 className="truncate text-sm font-semibold text-[#241C26] sm:text-base">
                          {ride.pickup}
                        </h3>
                      </div>

                      <div>
                        <p className="mb-1 text-xs text-gray-400">
                          DESTINATION
                        </p>
                        <h3 className="truncate text-sm font-semibold text-[#241C26] sm:text-base">
                          {ride.destination}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5EFF6] text-[#4A0E4E]">
                        <FaCarSide />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">{ride.type}</p>
                        <p className="text-sm font-medium text-gray-700">
                          {ride.driver}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-gray-400">Ride fare</p>
                      <p className="text-base font-bold text-[#4A0E4E]">
                        {ride.fare}
                      </p>
                    </div>
                  </div>

                  {ride.status === "Ongoing" && (
                    <div className="mt-4 rounded-xl bg-blue-50 px-3 py-3 text-xs text-blue-700">
                      Your ride is currently in progress.
                    </div>
                  )}

                  {ride.status === "Upcoming" && (
                    <div className="mt-4 rounded-xl bg-[#F8F3F8] px-3 py-3 text-xs text-[#4A0E4E]">
                      Your ride is scheduled. Check back for updates.
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            /* Empty State */
            <div className="rounded-2xl border border-gray-100 bg-white px-5 py-14 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5EFF6] text-2xl text-[#4A0E4E]">
                <FaHistory />
              </div>

              <h3 className="text-lg font-bold text-[#241C26]">
                No {activeFilter === "All" ? "" : activeFilter.toLowerCase()} rides yet
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
                {activeFilter === "All"
                  ? "Your rides will appear here once you start booking journeys with Campus Ride."
                  : `You don't have any ${activeFilter.toLowerCase()} rides at the moment.`}
              </p>
            </div>
          )}
        </div>

        {/* Sample Data Notice */}
        <p className="mt-6 text-center text-xs text-gray-400">
          Preview data — your actual ride information will appear here once
          booking is connected.
        </p>
      </main>
    </div>
  );
}

export default MyRides;
