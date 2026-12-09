
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowDown,
  FaCarSide,
  FaArrowRight,
} from "react-icons/fa";

const transactions = [
  {
    id: 1,
    title: "Wallet Top-up",
    description: "Added to wallet",
    date: "Dec 8, 2026",
    time: "08:45 AM",
    amount: 2000,
    type: "credit",
    status: "Successful",
  },
  {
    id: 2,
    title: "Ride Payment",
    description: "Campus ride payment",
    date: "Dec 7, 2026",
    time: "04:20 PM",
    amount: 1500,
    type: "debit",
    status: "Completed",
  },
  {
    id: 3,
    title: "Wallet Top-up",
    description: "Added to wallet",
    date: "Dec 5, 2026",
    time: "11:30 AM",
    amount: 1000,
    type: "credit",
    status: "Successful",
  },
];

function TransactionHistory() {
  const navigate = useNavigate();

  const formatAmount = (amount) =>
    `₦${amount.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <section className="px-4 sm:px-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#241C26] sm:text-xl">
            Transaction History
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Your recent wallet activities
          </p>
        </div>

        <button
          onClick={() => navigate("/transaction-history")}
          className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#7A3A7D] transition hover:text-[#4A0E4E]"
        >
          See All <FaArrowRight className="text-xs" />
        </button>
      </div>

      <div className="space-y-3">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#F0E8F2] bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg ${
                  transaction.type === "credit"
                    ? "bg-[#E4F5EC] text-[#16834C]"
                    : "bg-[#F0E5F4] text-[#4A0E4E]"
                }`}
              >
                {transaction.type === "credit" ? (
                  <FaArrowDown />
                ) : (
                  <FaCarSide />
                )}
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-[#241C26]">
                  {transaction.title}
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                  {transaction.date} · {transaction.time}
                </p>

                <p className="mt-1 hidden text-xs text-gray-400 sm:block">
                  {transaction.description}
                </p>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <p
                className={`text-sm font-bold sm:text-base ${
                  transaction.type === "credit"
                    ? "text-[#16834C]"
                    : "text-[#241C26]"
                }`}
              >
                {transaction.type === "credit" ? "+" : "-"}
                {formatAmount(transaction.amount)}
              </p>

              <span
                className={`mt-2 inline-block rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  transaction.type === "credit"
                    ? "bg-[#E4F5EC] text-[#16834C]"
                    : "bg-[#F0E5F4] text-[#4A0E4E]"
                }`}
              >
                {transaction.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 text-center text-xs text-gray-400">
        Preview transactions — actual wallet activities will appear here once
        connected.
      </p>
    </section>
  );
}

export default TransactionHistory;
