
import { useAuth } from "../../contexts/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

export default function AccountRoute({ student: StudentPage, driver: DriverPage }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return null;
  }

  if (user.accountType === "driver" && DriverPage) {
    return <DriverPage />;
  }

  if (user.accountType === "student" && StudentPage) {
    return <StudentPage />;
  }

  return <div className="min-h-screen flex items-center justify-center text-sm text-gray-500">
    This page is not available for your account.
  </div>;
}
