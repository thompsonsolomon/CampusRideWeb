
import {
  Wallet,
  CalendarDays,
  Star,
  CheckCircle2,
  Clock3,
  TrendingUp,
} from "lucide-react";

const money = (value) => {
  if (value === undefined || value === null || value === "") {
    return "—";
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) return "—";

  return `₦${amount.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export default function DriverStats({ user }) {
  const todayEarnings = money(user?.todayEarnings);
  const todayTrips = user?.todayTrips ?? "—";

  const stats = [
    {
      title: "Weekly Earnings",
      value: money(user?.weeklyEarnings),
      subtitle: "This week",
      icon: CalendarDays,
    },
    {
      title: "Rating",
      value: user?.rating ?? "—",
      subtitle: "Driver rating",
      icon: Star,
    },
    {
      title: "Acceptance",
      value:
        user?.acceptanceRate === undefined ||
        user?.acceptanceRate === null
          ? "—"
          : `${user.acceptanceRate}%`,
      subtitle: "Acceptance rate",
      icon: CheckCircle2,
    },
    {
      title: "Online Hours",
      value: user?.onlineHours ?? "—",
      subtitle: "Today",
      icon: Clock3,
    },
  ];

  return (
    <section className="space-y-6">
      {/* Today's summary */}
      <div>
        <h2 className="mb-3 text-base font-bold text-[#241C26]">
          Today's Summary
        </h2>

        <div className="rounded-2xl border border-[#E9E1EA] bg-white p-4 shadow-sm sm:p-5">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <Wallet size={16} className="text-[#7A3A7D]" />
            Today's Earnings
          </div>

          <p className="mt-2 text-3xl font-extrabold tracking-tight text-[#241C26] sm:text-4xl">
            {todayEarnings}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={13} />
              {todayTrips} trips
            </span>

            {user?.todayEarningsChange !== undefined &&
              user?.todayEarningsChange !== null && (
                <span className="flex items-center gap-1 text-emerald-600">
                  <TrendingUp size={13} />
                  {user.todayEarningsChange}% from yesterday
                </span>
              )}
          </div>
        </div>
      </div>

      {/* Performance */}
      <div>
        <h2 className="mb-3 text-base font-bold text-[#241C26]">
          Performance
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="flex min-h-[94px] items-center gap-3 rounded-2xl border border-[#E9E1EA] bg-white p-3 shadow-sm sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2E8F3] text-[#4A0E4E]">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <p className="mt-0.5 truncate text-lg font-extrabold text-[#241C26]">
                    {stat.value}
                  </p>

                  <p className="text-[10px] text-gray-400">
                    {stat.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
