
import { useEffect, useState } from "react";
import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaSave,
  FaSpinner,
  FaCheckCircle,
} from "react-icons/fa";

import { useAuth } from "../../../contexts/AuthContext";
import { updateUserProfile } from "../../../utils/firebaseUtils";

export default function ProfileForm() {
  const { user, firebaseUser } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
      setPhone(user.phone || "");
    }
  }, [user]);

  if (!user) return null;

  const email = user.email || firebaseUser?.email || "";

  const handleUpdate = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const result = await updateUserProfile({
        uid: user.uid,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
        firebaseUser,
      });

      if (result?.success) {
        setSuccess("Your profile has been updated successfully.");
      } else {
        setError(result?.message || "Unable to update your profile. Please try again.");
      }
    } catch (err) {
      console.error("Profile update error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full bg-[#FAF8FB] border border-[#EEE5F1] rounded-[13px] px-4 py-3.5 text-[12px] text-[#241C26] placeholder:text-gray-400 outline-none transition focus:border-[#7A3A7D] focus:ring-2 focus:ring-[#7A3A7D]/10";

  return (
    <section className="w-full bg-white rounded-[26px] border border-[#F0E8F3] shadow-[0_5px_24px_rgba(36,28,38,0.04)] p-5 sm:p-7">

      {/* Section Heading */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-[17px] font-extrabold text-[#241C26]">
            Personal Information
          </h2>
          <p className="text-[11px] text-gray-400 mt-1">
            Keep your account details up to date.
          </p>
        </div>

        <div className="w-10 h-10 rounded-[13px] bg-[#F3E9FA] flex items-center justify-center shrink-0">
          <FaUser className="text-[#7A3A7D]" />
        </div>
      </div>

      <form onSubmit={handleUpdate} className="space-y-5">

        {/* Name Fields */}
        <div>
          <label className="block text-[11px] font-bold text-[#514452] mb-2">
            First Name
          </label>
          <div className="relative">
            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A829D] text-xs" />
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Enter your first name"
              required
              className={`${inputStyle} pl-10`}
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-[#514452] mb-2">
            Last Name
          </label>
          <div className="relative">
            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A829D] text-xs" />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Enter your last name"
              required
              className={`${inputStyle} pl-10`}
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-[11px] font-bold text-[#514452] mb-2">
            Email Address
          </label>
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A829D] text-xs" />
            <input
              type="email"
              value={email}
              readOnly
              className={`${inputStyle} pl-10 cursor-not-allowed opacity-70`}
            />
          </div>
          <p className="text-[10px] text-gray-400 mt-1.5">
            Your registered email address cannot be edited here.
          </p>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-[11px] font-bold text-[#514452] mb-2">
            Phone Number
          </label>
          <div className="relative">
            <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A829D] text-xs" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className={`${inputStyle} pl-10`}
            />
          </div>
        </div>

        {/* Feedback */}
        {success && (
          <div className="flex items-start gap-2 rounded-xl bg-green-50 border border-green-100 p-3 text-green-700">
            <FaCheckCircle className="text-sm mt-0.5 shrink-0" />
            <p className="text-[11px] font-medium">{success}</p>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-red-600">
            <p className="text-[11px] font-medium">{error}</p>
          </div>
        )}

        {/* Save Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 rounded-full bg-[#4A0E4E] hover:bg-[#390A3D] text-white py-4 text-[12px] font-bold shadow-[0_5px_15px_rgba(74,14,78,0.18)] active:scale-[0.98] transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <FaSpinner className="animate-spin" />
              Saving Changes...
            </>
          ) : (
            <>
              <FaSave />
              Save Changes
            </>
          )}
        </button>
      </form>
    </section>
  );
}
