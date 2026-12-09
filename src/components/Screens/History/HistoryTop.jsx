import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar } from "lucide-react";

export default function HistoryHeader({ onDateChange }) {
  const navigate = useNavigate();
  const dateInputRef = useRef(null);

  const handleDateChange = (e) => {
    if (onDateChange) {
      onDateChange(e.target.value);
    }
  };

  return (
    <header className="relative w-full overflow-hidden rounded-b-[28px] bg-gradient-to-br from-[#FAF6FD] via-[#F4EBFB] to-[#EADAF7] px-5 pt-5 pb-6">
      {/* Soft concentric lavender shapes in top-right */}
      <div className="pointer-events-none absolute -right-14 -top-20 h-60 w-60 rounded-full bg-[#EFE2FA]/80" />
      <div className="pointer-events-none absolute -right-6 -top-10 h-44 w-44 rounded-full bg-[#E6D3F6]/70" />

      {/* Top action buttons */}
      <div className="relative z-10 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#241C26] shadow-[0_4px_14px_rgba(74,14,78,0.06)] active:scale-95 transition"
        >
          <ArrowLeft size={20} strokeWidth={2.2} />
        </button>

        <button
          type="button"
          onClick={() => {
            if (dateInputRef.current?.showPicker) {
              dateInputRef.current.showPicker();
            } else {
              dateInputRef.current?.click();
            }
          }}
          aria-label="Filter rides by date"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#241C26] shadow-[0_4px_14px_rgba(74,14,78,0.06)] active:scale-95 transition"
        >
          <Calendar size={19} strokeWidth={2.1} />
        </button>

        <input
          ref={dateInputRef}
          type="date"
          onChange={handleDateChange}
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          tabIndex={-1}
        />
      </div>

      {/* Title, subtitle & right-side car/pin illustration */}
      <div className="relative z-10 mt-6 flex items-end justify-between gap-3">
        <div className="min-w-0 pb-1">
          <h1 className="text-[32px] sm:text-[36px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#241C26]">
            My Rides
          </h1>

          <p className="mt-1.5 text-[14px] font-normal leading-snug text-[#6E6273]">
            View your ride history and details
          </p>
        </div>

        <div className="relative -mb-2 -mr-2 h-[108px] w-[158px] shrink-0 flex items-end justify-end">
          <img
            src="/history.jpeg"
            alt="Campus ride route illustration"
            className="h-full w-full object-cover object-left-bottom select-none pointer-events-none"
          />
        </div>
      </div>
    </header>
  );
}