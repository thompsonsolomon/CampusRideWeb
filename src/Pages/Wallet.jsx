import ResponsiveHeader from "../components/common/ResponsiveHeader";
import QuickActions from "../components/Screens/Home/QuickActions";
import TransactionHistory from "../components/Screens/Wallet/TransactionHistory";
import WalletActions from "../components/Screens/Wallet/WalletActions";
import WalletBalance from "../components/Screens/Wallet/WalletBalance";
import WalletTop from "../components/Screens/Wallet/WalletTop";

function Wallet() {
  return (
    <div className="bg-white w-full min-h-[100dvh]">
      <main className="w-full pb-[100px]">
        <WalletTop />
        <WalletBalance />
        <WalletActions />
        <QuickActions />
        <TransactionHistory />
      </main>

      <ResponsiveHeader />
    </div>
  );
}

export default Wallet;