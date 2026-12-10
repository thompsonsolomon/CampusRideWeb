
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  IdCard,
  CarFront,
  ShieldCheck,
  ChevronRight,
  CheckCircle2,
  Circle,
} from "lucide-react";

export default function DriverRequiredActions({ verification, isActive }) {
  const navigate = useNavigate();

  const hasLicense = Boolean(
    verification?.licenseNumber && verification?.licenseImage
  );

  const hasVehicle = Boolean(
    verification?.vehicleType &&
    verification?.vehicleModel &&
    verification?.vehiclePlateNumber
  );

  const actions = [
    {
      label: "Upload Driver's Licence",
      description: "Provide your licence information and image.",
      completed: hasLicense,
      icon: IdCard,
    },
    {
      label: "Submit Vehicle Details",
      description: "Add your vehicle information.",
      completed: hasVehicle,
      icon: CarFront,
    },
    {
      label: "Admin Verification",
      description: isActive
        ? "Your documents have been approved."
        : "Your documents will be reviewed by our team.",
      completed: verification?.verificationStatus === "approved",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="mb-7 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-purple-50 p-3 text-[#4A0E4E]">
          <ClipboardList size={25} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[#241C26]">
            Required Actions
          </h2>
          <p className="text-xs text-gray-500">
            Your driver verification progress
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <div key={action.label} className="flex items-start gap-3">
              <div className="mt-0.5">
                {action.completed ? (
                  <CheckCircle2 className="text-green-600" size={21} />
                ) : (
                  <Circle className="text-purple-300" size={21} />
                )}
              </div>

              <div className="flex flex-1 items-start gap-3">
                <Icon size={21} className="mt-0.5 text-[#4A0E4E]" />

                <div>
                  <p className="text-sm font-semibold text-[#241C26]">
                    {action.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">
                    {action.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!isActive && (
        <button
          onClick={() => navigate("/driver/verification")}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A0E4E] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#7A3A7D]"
        >
          Go to Verification
          <ChevronRight size={18} />
        </button>
      )}
    </section>
  );
}
