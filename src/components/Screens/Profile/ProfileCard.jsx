
import { useRef, useState } from "react";
import { FaCamera, FaCheckCircle, FaEnvelope, FaSpinner } from "react-icons/fa";
import { useAuth } from "../../../contexts/AuthContext";
import { uploadToCloudinary } from "../../../utils/cloudinaryUtils";
import { doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { db } from "../../../Helpers/firebase";
import ProfileImg from "../../../assets/images/profileImg.png";

export default function ProfileCard({ onEdit }) {
  const { user, firebaseUser } = useAuth();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  if (!user) return null;
  console.log(user)

  const fullName =
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    user.userName ||
    firebaseUser?.displayName ||
    "Campus Rider";

  const email = user.email || firebaseUser?.email || "";
  const isVerified =
    user.verificationStatus === "verified" || user.isStudentVerified === true;

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Please choose an image smaller than 5MB.");
      e.target.value = "";
      return;
    }

    if (!firebaseUser || !user.uid) return;

    try {
      setUploading(true);

      const result = await uploadToCloudinary(file);

      if (!result.success || !result.url) {
        throw new Error("Image upload failed.");
      }

      await updateProfile(firebaseUser, { photoURL: result.url });

      await updateDoc(doc(db, "users", user.uid), {
        photoURL: result.url,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error(err);
      setError("Couldn't update your profile photo. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <section className="relative overflow-hidden rounded-[24px] bg-white border border-[#F0E8F3] shadow-[0_5px_24px_rgba(36,28,38,0.04)]">
      <div className="absolute inset-x-0 top-0 h-[105px] bg-[#4A0E4E]" />
      <div className="absolute -top-16 -right-8 w-48 h-48 rounded-full border-[22px] border-white/10" />
      <div className="absolute top-8 right-32 w-16 h-16 rounded-full bg-white/5" />

      <div className="relative px-5 sm:px-7 pt-8 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="relative w-fit shrink-0">
            <div className="w-[104px] h-[104px] rounded-full bg-white p-[5px] shadow-lg">
              <img
                src={user.photoURL || ProfileImg}
                alt={fullName}
                className="w-full h-full rounded-full object-cover"
              />
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              aria-label="Change profile picture"
              className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#7A3A7D] border-[3px] border-white text-white flex items-center justify-center shadow-md disabled:opacity-60"
            >
              {uploading ? (
                <FaSpinner className="animate-spin text-xs" />
              ) : (
                <FaCamera className="text-xs" />
              )}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          <div className="flex-1 min-w-0 sm:pb-1">
            <h2 className="text-[21px] font-extrabold text-[#241C26] truncate">
              {fullName}
            </h2>

            <div className="flex items-center gap-2 mt-1.5 text-gray-500">
              <FaEnvelope className="text-[#7A3A7D] text-[11px] shrink-0" />
              <p className="text-[11px] truncate">{email}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-3">
              {isVerified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 text-green-700 px-3 py-1.5 text-[10px] font-bold">
                  <FaCheckCircle />
                  Student Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3E9FA] text-[#4A0E4E] px-3 py-1.5 text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7A3A7D]" />
                  Verification Pending
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onEdit}
            className="sm:mb-1 rounded-full border border-[#EADDEE] px-4 py-2.5 text-[11px] font-bold text-[#4A0E4E] hover:bg-[#F8F4FA] transition"
          >
            Edit Profile
          </button>
        </div>

        {uploading && (
          <p className="text-[11px] text-[#7A3A7D] mt-3">
            Uploading profile picture...
          </p>
        )}

        {error && (
          <p className="text-[11px] text-red-500 mt-3">{error}</p>
        )}
      </div>
    </section>
  );
}
