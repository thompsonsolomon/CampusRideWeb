
import { Clock3, ArrowRight, FileClock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DriverRecentActivity({ activities = [] }) {
  const navigate = useNavigate();

  return (
    <section className="mb-6 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock3 size={22} className="text-[#4A0E4E]" />
          <h2 className="text-lg font-bold text-[#241C26]">
            Recent Activity
          </h2>
        </div>

        <button
          onClick={() => navigate("/driver/trips")}
          className="flex items-center gap-1 text-sm font-semibold text-[#4A0E4E]"
        >
          See all <ArrowRight size={16} />
        </button>
      </div>

      {activities.length === 0 ? (
        <div className="py-7 text-center">
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-purple-50">
            <FileClock size={38} className="text-purple-300" />
          </div>

          <h3 className="font-semibold text-[#241C26]">
            No recent activity yet.
          </h3>

          <p className="mx-auto mt-1 max-w-xs text-sm text-gray-500">
            Your activity will appear here once you start using the app.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {activities.slice(0, 4).map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0"
            >
              <div>
                <p className="text-sm font-semibold text-[#241C26]">
                  {activity.title}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {activity.description}
                </p>
              </div>

              <p className="text-xs text-gray-400">
                {activity.date}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
