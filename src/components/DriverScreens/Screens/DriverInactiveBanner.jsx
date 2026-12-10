
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  FileCheck2,
} from "lucide-react";

export default function DriverInactiveBanner({ isActive }) {
  const navigate = useNavigate();

  if (isActive) {
    return (
      <section className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600">
            <ShieldCheck size={23} />
          </div>

          <div>
            <p className="text-sm font-bold text-emerald-900">
              Account verified
            </p>
            <p className="mt-0.5 text-xs text-emerald-700">
              Your driver account is active.
            </p>
          </div>
        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
          Active
        </span>
      </section>
    );
  }

  return (
    <section className="relative mb-7 overflow-hidden rounded-3xl bg-[#4A0E4E] p-5 text-white shadow-[0_12px_30px_rgba(74,14,78,0.15)] sm:p-6">
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[25px] border-white/[0.06]" />
      <div className="pointer-events-none absolute -bottom-16 right-16 h-40 w-40 rounded-full bg-white/[0.04]" />

      <div className="relative">
        <div className="flex items-center gap-2">
          <ShieldAlert size={17} className="text-[#E7C8EA]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E7C8EA]">
            Account activation
          </span>
        </div>

        <h3 className="mt-3 max-w-sm text-xl font-bold leading-snug sm:text-2xl">
          Complete your driver verification
        </h3>

        <p className="mt-2 max-w-md text-sm leading-6 text-white/75">
          Your driver account is approved, but you cannot accept rides
          until your licence and vehicle documents have been submitted
          and verified.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/driver/verification")}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#4A0E4E] transition hover:bg-[#F5EAF6]"
          >
            <FileCheck2 size={17} />
            Complete verification
            <ArrowRight size={16} />
          </button>

          <span className="text-xs font-medium text-white/60">
            Your dashboard remains available.
          </span>
        </div>
      </div>
    </section>
  );
}
