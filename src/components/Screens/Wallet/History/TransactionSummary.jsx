
import React from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";

function TransactionSummary({ transactions }) {
  const totalReceived = transactions
    .filter((item) => item.type === "credit")
    .reduce((total, item) => total + item.amount, 0);

  const totalSpent = transactions
    .filter((item) => item.type === "debit")
    .reduce((total, item) => total + item.amount, 0);

  const formatAmount = (amount) =>
    `₦${amount.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="grid grid-cols-2 gap-3 px-4 sm:px-6">
      <div className="rounded-2xl border border-green-100 bg-[#F0FAF4] p-4 sm:p-5">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-700">
          <FaArrowDown />
        </div>

        <p className="text-xs text-gray-500 sm:text-sm">Total Received</p>

        <h2 className="mt-1 text-lg font-bold text-green-700 sm:text-2xl">
          {formatAmount(totalReceived)}
        </h2>
      </div>

      <div className="rounded-2xl border border-red-100 bg-[#FFF5F5] p-4 sm:p-5">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-600">
          <FaArrowUp />
        </div>

        <p className="text-xs text-gray-500 sm:text-sm">Total Spent</p>

        <h2 className="mt-1 text-lg font-bold text-red-600 sm:text-2xl">
          {formatAmount(totalSpent)}
        </h2>
      </div>
    </div>
  );
}

export default TransactionSummary;
