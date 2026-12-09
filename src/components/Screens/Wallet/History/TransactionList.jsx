
import React, { useState } from "react";
import {
  FaArrowDown,
  FaCarSide,
  FaCreditCard,
  FaUndo,
  FaWallet,
} from "react-icons/fa";

const filters = ["All", "Credits", "Debits"];

function TransactionList({ transactions }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredTransactions = transactions.filter((transaction) => {
    if (activeFilter === "Credits") return transaction.type === "credit";
    if (activeFilter === "Debits") return transaction.type === "debit";
    return true;
  });

  const formatAmount = (amount) =>
    `₦${amount.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const getIcon = (transaction) => {
    if (transaction.category === "topup") return <FaWallet />;
    if (transaction.category === "refund") return <FaUndo />;
    if (transaction.category === "payment") return <FaCarSide />;
    return <FaCreditCard />;
  };

  return (
    <section className="px-4 pt-7 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#241C26]">
            All Transactions
          </h2>
          <p className="mt-1 text-xs text-gray-400">
            Your complete wallet activity
          </p>
        </div>

        <span className="text-xs text-gray-400">
          {filteredTransactions.length} records
        </span>
      </div>

      {/* Filters */}
      <div className="mb-5 flex gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
              activeFilter === filter
                ? "bg-[#4A0E4E] text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:border-[#7A3A7D]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Transactions */}
      <div className="space-y-3">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg ${
                    transaction.type === "credit"
                      ? "bg-green-50 text-green-700"
                      : "bg-[#F3E9F5] text-[#4A0E4E]"
                  }`}
                >
                  {getIcon(transaction)}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-[#241C26]">
                    {transaction.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {transaction.date} · {transaction.time}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {transaction.reference}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p
                  className={`text-sm font-bold sm:text-base ${
                    transaction.type === "credit"
                      ? "text-green-700"
                      : "text-[#241C26]"
                  }`}
                >
                  {transaction.type === "credit" ? "+" : "-"}
                  {formatAmount(transaction.amount)}
                </p>

                <span
                  className={`mt-2 inline-block rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    transaction.status === "Successful"
                      ? "bg-green-50 text-green-700"
                      : transaction.status === "Pending"
                      ? "bg-orange-50 text-orange-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {transaction.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-gray-100 bg-white px-5 py-14 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3E9F5] text-xl text-[#4A0E4E]">
              <FaCreditCard />
            </div>

            <h3 className="font-bold text-[#241C26]">
              No {activeFilter.toLowerCase()} yet
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-sm text-gray-500">
              Your {activeFilter.toLowerCase()} transactions will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default TransactionList;
