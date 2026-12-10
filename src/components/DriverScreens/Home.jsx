
import { LoaderCircle } from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import DriverHeader from "./Screens/DriverHeader";
import DriverInactiveBanner from "./Screens/DriverInactiveBanner";
import DriverStats from "./Screens/DriverStats";
import DriverDemandCard from "./Screens/DriverDemandCard";
import ResponsiveHeader from "../common/ResponsiveHeader";


export default function DriverHome() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFAFD]">
        <LoaderCircle
          size={32}
          className="animate-spin text-[#4A0E4E]"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFAFD] px-5">
        <p className="text-center text-sm text-gray-500">
          Unable to load your driver account. Please sign in again.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCFAFD]">
      <main className="mx-auto w-full max-w-5xl px-4 pb-32 pt-6 sm:px-6 sm:pt-8">
        <DriverHeader user={user} />

        <DriverInactiveBanner
          isActive={user.isDriverActive === true}
        />

        <DriverStats user={user} />

        <DriverDemandCard />
      </main>

      <ResponsiveHeader />
    </div>
  );
}
