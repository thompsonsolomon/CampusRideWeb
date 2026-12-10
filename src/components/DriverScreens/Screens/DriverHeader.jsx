
import { useNavigate } from "react-router-dom";
import { Bell, UserRound } from "lucide-react";

export default function DriverHeader({ user }) {
  const navigate = useNavigate();

  const name =
    user?.firstName ||
    user?.fullName?.trim().split(" ")[0] ||
    "Driver";

  return (
    <header className="mb-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#241C26] sm:text-2xl">
            Welcome Back! 👋
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Ready to earn today, {name}?
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/driver/notifications")}
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#241C26] transition hover:bg-[#F0E5F1]"
          >
            <Bell size={21} />
          </button>

          <button
            type="button"
            onClick={() => navigate("/driver/settings")}
            aria-label="Profile"
            className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-[#E8D8E9] bg-[#F0E5F1] text-[#4A0E4E]"
          >
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={20} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
