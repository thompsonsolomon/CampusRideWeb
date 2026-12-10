
import { Headset, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DriverSupport() {
  const navigate = useNavigate();

  return (
    <section className="mb-7 flex items-center justify-between gap-3 overflow-hidden rounded-2xl bg-[#F0DDF7] p-5">
      <div className="min-w-0">
        <div className="mb-2 flex items-center gap-2 text-[#4A0E4E]">
          <Headset size={23} />
          <h2 className="font-bold">Need Help?</h2>
        </div>

        <p className="mb-4 max-w-[230px] text-xs leading-relaxed text-[#513957]">
          Our support team is here to help you with any issues.
        </p>

        <button
          onClick={() => navigate("/driver/support")}
          className="rounded-full border border-[#4A0E4E] bg-white/60 px-5 py-2.5 text-sm font-semibold text-[#4A0E4E] transition hover:bg-white"
        >
          Contact Support
        </button>
      </div>

      <div className="shrink-0 rounded-full bg-purple-200/60 p-4 text-[#4A0E4E]">
        <MessageCircle size={42} />
      </div>
    </section>
  );
}
