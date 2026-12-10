
import { Flame, MapPin, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DriverDemandCard() {
  const navigate = useNavigate();

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E9E1EA] bg-white p-4 shadow-sm">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5EAF6] text-[#4A0E4E]">
            <Flame size={22} />
          </div>

          <div className="min-w-0">
            <p className="text-sm font-bold text-[#241C26]">
              Campus Demand
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Demand updates for your campus will appear here.
            </p>
          </div>
        </div>

        <MapPin size={19} className="shrink-0 text-[#7A3A7D]" />
      </div>
    </section>
  );
}
