
import React from "react";


import HistoryTop from "../components/Screens/Wallet/History/HistoryTop";
import TransactionSummary from "../components/Screens/Wallet/History/TransactionSummary";
import TransactionList from "../components/Screens/Wallet/History/TransactionList";
import ResponsiveHeader from "../components/common/ResponsiveHeader";

const sampleTransactions = [
  {
    id: 1,
    title: "Wallet Top-up",
    date: "Dec 8, 2026",
    time: "08:45 AM",
    amount: 5000,
    type: "credit",
    category: "topup",
    status: "Successful",
    reference: "REF: CR-TOP-001",
  },
  {
    id: 2,
    title: "Ride Payment",
    date: "Dec 7, 2026",
    time: "04:20 PM",
    amount: 1500,
    type: "debit",
    category: "payment",
    status: "Successful",
    reference: "REF: CR-PAY-002",
  },
  {
    id: 3,
    title: "Wallet Top-up",
    date: "Dec 5, 2026",
    time: "11:30 AM",
    amount: 2000,
    type: "credit",
    category: "topup",
    status: "Successful",
    reference: "REF: CR-TOP-003",
  },
  {
    id: 4,
    title: "Ride Payment",
    date: "Dec 4, 2026",
    time: "02:15 PM",
    amount: 1200,
    type: "debit",
    category: "payment",
    status: "Successful",
    reference: "REF: CR-PAY-004",
  },
  {
    id: 5,
    title: "Ride Refund",
    date: "Dec 3, 2026",
    time: "09:10 AM",
    amount: 800,
    type: "credit",
    category: "refund",
    status: "Successful",
    reference: "REF: CR-REF-005",
  },
  {
    id: 6,
    title: "Wallet Top-up",
    date: "Dec 2, 2026",
    time: "01:45 PM",
    amount: 1500,
    type: "credit",
    category: "topup",
    status: "Pending",
    reference: "REF: CR-TOP-006",
  },
];

function TransactionHistory() {
  return (
    <div className="bg-[#FAF9FB] w-full min-h-[100dvh]">
      <main className="w-full pb-[100px]">
        <HistoryTop />

        <TransactionSummary transactions={sampleTransactions} />

        <TransactionList transactions={sampleTransactions} />
      </main>

      <ResponsiveHeader />
    </div>
  );
}

export default TransactionHistory;
