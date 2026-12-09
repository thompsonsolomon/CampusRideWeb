
import { useEffect, useState } from "react";
import { auth, db } from "../Helpers/firebase";

import {
  onAuthStateChanged,
  sendEmailVerification,
  reload,
} from "firebase/auth";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";


import {
  FaArrowLeft,
  FaEnvelope,
  FaCheckCircle,
  FaIdCard,
  FaUniversity,
  FaUpload,
  FaClock,
  FaTimesCircle,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { uploadToCloudinary } from "../utils/cloudinaryUtils";

export default function Verification() {
  const navigate = useNavigate();

  const [user, setUser] = useState(auth.currentUser);

  const [emailVerified, setEmailVerified] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailMessage, setEmailMessage] = useState("");

  const [university, setUniversity] = useState("");
  const [studentId, setStudentId] = useState("");
  const [studentCard, setStudentCard] = useState(null);

  const [verificationStatus, setVerificationStatus] =
    useState("not_submitted");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load authenticated user and verification details
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (!currentUser) {
        setLoading(false);
        return;
      }

      setEmailVerified(currentUser.emailVerified);

      try {
        const verificationRef = doc(
          db,
          "studentVerifications",
          currentUser.uid
        );

        const verificationSnap = await getDoc(verificationRef);

        if (verificationSnap.exists()) {
          const data = verificationSnap.data();

          setUniversity(data.university || "");
          setStudentId(data.studentId || "");
          setVerificationStatus(data.status || "not_submitted");
        }
      } catch (err) {
        console.error("Verification loading error:", err);
        setError("Unable to load your verification details.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Send or resend email verification
  const handleEmailVerification = async () => {
    if (!auth.currentUser) return;

    try {
      setEmailLoading(true);
      setEmailMessage("");
      setError("");

      await reload(auth.currentUser);

      if (auth.currentUser.emailVerified) {
        setEmailVerified(true);
        setEmailMessage("Your email is already verified.");
        return;
      }

      await sendEmailVerification(auth.currentUser);

      setEmailMessage(
        "Verification email sent. Please check your inbox."
      );
    } catch (err) {
      console.error("Email verification error:", err);

      setError(
        err.code === "auth/too-many-requests"
          ? "Too many requests. Please try again later."
          : "Unable to send verification email."
      );
    } finally {
      setEmailLoading(false);
    }
  };

  // Refresh email verification status
  const handleCheckEmail = async () => {
    if (!auth.currentUser) return;

    try {
      setEmailLoading(true);
      setError("");
      setEmailMessage("");

      await reload(auth.currentUser);

      if (auth.currentUser.emailVerified) {
        setEmailVerified(true);
        setEmailMessage("Your email has been verified successfully.");
      } else {
        setEmailMessage(
          "Your email is not verified yet. Please check your inbox."
        );
      }
    } catch (err) {
      console.error("Email verification check error:", err);
      setError("Unable to check your email verification.");
    } finally {
      setEmailLoading(false);
    }
  };

  // Select student ID card
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please select a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Your student ID image must be below 5MB.");
      return;
    }

    setStudentCard(file);
    setError("");
    setSuccess("");
  };

  // Submit student verification
  const handleStudentVerification = async (e) => {
    e.preventDefault();

    if (!university.trim() || !studentId.trim() || !studentCard) {
      setError("Please complete all fields and upload your student ID.");
      return;
    }

    if (!auth.currentUser) {
      setError("Please sign in again.");
      return;
    }

    if (
      verificationStatus !== "not_submitted" &&
      verificationStatus !== "rejected"
    ) {
      setError("Your verification has already been submitted.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const currentUser = auth.currentUser;
      const uid = currentUser.uid;

      // Upload student ID image to Cloudinary
      const uploadResult = await uploadToCloudinary(studentCard);

      if (!uploadResult.success) {
        throw new Error(
          uploadResult.error || "Student ID upload failed."
        );
      }

      // Save verification details in Firestore
      const verificationRef = doc(
        db,
        "studentVerifications",
        uid
      );

      await setDoc(
        verificationRef,
        {
          uid,
          university: university.trim(),
          studentId: studentId.trim(),
          documentUrl: uploadResult.url,
          cloudinaryPublicId: uploadResult.publicId,
          status: "pending",
          submittedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setVerificationStatus("pending");
      setStudentCard(null);

      setSuccess(
        "Your student verification has been submitted successfully."
      );
    } catch (err) {
      console.error("Student verification error:", err);
      setError(
        err.message || "Unable to submit your verification. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-9 h-9 border-4 border-[#F3E9FA] border-t-[#4A0E4E] rounded-full animate-spin" />
      </div>
    );
  }

  // Unauthenticated state
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-xl font-bold text-[#241C26]">
          Sign in to continue
        </h2>

        <button
          onClick={() => navigate("/auth/login")}
          className="mt-5 px-6 py-3 bg-[#4A0E4E] text-white rounded-full"
        >
          Sign In
        </button>
      </div>
    );
  }

  const statusStyles = {
    not_submitted: "bg-gray-100 text-gray-600",
    pending: "bg-orange-50 text-orange-600",
    approved: "bg-green-50 text-green-700",
    rejected: "bg-red-50 text-red-600",
  };

  const statusLabels = {
    not_submitted: "Not Submitted",
    pending: "Under Review",
    approved: "Verified",
    rejected: "Rejected",
  };

  return (
    <div className="min-h-screen bg-[#FDFBFE] pb-28">

      {/* Header */}
      <header className="bg-[#F8F1FC] px-5 pt-6 pb-8">
        <button
          onClick={() => navigate(-1)}
          className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#4A0E4E] shadow-sm"
        >
          <FaArrowLeft />
        </button>

        <div className="mt-7">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7A3A7D]">
            Account security
          </p>

          <h1 className="text-[29px] font-extrabold text-[#241C26] mt-2">
            Verification
          </h1>

          <p className="text-sm text-gray-500 mt-2 max-w-sm">
            Verify your email and student identity to build trust on Campus Ride.
          </p>
        </div>
      </header>

      <main className="max-w-[650px] mx-auto px-5 pt-6 space-y-5">

        {/* Email Verification */}
        <section className="bg-white border border-[#F0E8F3] rounded-[20px] p-5 shadow-sm">

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#F3E9FA] flex items-center justify-center text-[#4A0E4E]">
                <FaEnvelope className="text-lg" />
              </div>

              <div>
                <h2 className="font-bold text-[#241C26]">
                  Email Verification
                </h2>

                <p className="text-[11px] text-gray-400 mt-0.5">
                  Verify your email address
                </p>
              </div>
            </div>

            <span
              className={`text-[9px] font-bold px-3 py-1.5 rounded-full ${
                emailVerified
                  ? "bg-green-50 text-green-700"
                  : "bg-orange-50 text-orange-600"
              }`}
            >
              {emailVerified ? "Verified" : "Unverified"}
            </span>
          </div>

          <div className="mt-5 bg-[#F8F4FA] rounded-xl p-3">
            <p className="text-[10px] text-gray-400">
              Registered email
            </p>

            <p className="text-sm font-semibold text-[#4A0E4E] break-all mt-1">
              {user.email}
            </p>
          </div>

          {!emailVerified && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <button
                onClick={handleEmailVerification}
                disabled={emailLoading}
                className="py-3 rounded-full bg-[#4A0E4E] text-white text-xs font-bold disabled:opacity-50"
              >
                {emailLoading ? "Please wait..." : "Send Verification Email"}
              </button>

              <button
                onClick={handleCheckEmail}
                disabled={emailLoading}
                className="py-3 rounded-full border border-[#4A0E4E] text-[#4A0E4E] text-xs font-bold disabled:opacity-50"
              >
                Check Verification
              </button>
            </div>
          )}

          {emailVerified && (
            <div className="mt-4 flex items-center gap-2 text-green-700 text-xs font-semibold">
              <FaCheckCircle />
              Your email address has been verified.
            </div>
          )}

          {emailMessage && (
            <p className="mt-3 text-xs text-[#4A0E4E]">
              {emailMessage}
            </p>
          )}
        </section>

        {/* Student Verification */}
        <section className="bg-white border border-[#F0E8F3] rounded-[20px] p-5 shadow-sm">

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#F3E9FA] flex items-center justify-center text-[#4A0E4E]">
                <FaIdCard className="text-xl" />
              </div>

              <div>
                <h2 className="font-bold text-[#241C26]">
                  Student Verification
                </h2>

                <p className="text-[11px] text-gray-400 mt-0.5">
                  Confirm your student identity
                </p>
              </div>
            </div>

            <span
              className={`text-[9px] font-bold px-3 py-1.5 rounded-full ${
                statusStyles[verificationStatus] || statusStyles.not_submitted
              }`}
            >
              {statusLabels[verificationStatus] || "Not Submitted"}
            </span>
          </div>

          {verificationStatus === "approved" && (
            <div className="mt-5 bg-green-50 rounded-xl p-4 flex gap-3">
              <FaCheckCircle className="text-green-600 mt-0.5" />
              <p className="text-xs text-green-700">
                Your student identity has been verified successfully.
              </p>
            </div>
          )}

          {verificationStatus === "pending" && (
            <div className="mt-5 bg-orange-50 rounded-xl p-4 flex gap-3">
              <FaClock className="text-orange-500 mt-0.5" />
              <p className="text-xs text-orange-700">
                Your student ID has been submitted and is awaiting administrator review.
              </p>
            </div>
          )}

          {verificationStatus === "rejected" && (
            <div className="mt-5 bg-red-50 rounded-xl p-4 flex gap-3">
              <FaTimesCircle className="text-red-600 mt-0.5" />
              <p className="text-xs text-red-700">
                Your previous submission was rejected. You can submit a new document.
              </p>
            </div>
          )}

          {(verificationStatus === "not_submitted" ||
            verificationStatus === "rejected") && (
            <form
              onSubmit={handleStudentVerification}
              className="mt-5 space-y-4"
            >

              <div>
                <label className="text-xs font-semibold text-[#241C26]">
                  University / Institution
                </label>

                <div className="relative mt-2">
                  <FaUniversity className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A3A7D]" />

                  <input
                    type="text"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    placeholder="Enter your institution"
                    className="w-full bg-[#F8F4FA] border border-[#F0E8F3] rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-[#7A3A7D]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#241C26]">
                  Student ID Number
                </label>

                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="Enter your student ID"
                  className="w-full mt-2 bg-[#F8F4FA] border border-[#F0E8F3] rounded-xl py-3 px-4 text-sm outline-none focus:border-[#7A3A7D]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#241C26]">
                  Upload Student ID Card
                </label>

                <label className="mt-2 min-h-[145px] border-2 border-dashed border-[#DCC9E3] rounded-2xl bg-[#FBF9FC] flex flex-col items-center justify-center text-center px-4 cursor-pointer hover:bg-[#F8F1FC] transition">
                  <FaUpload className="text-2xl text-[#7A3A7D] mb-3" />

                  <span className="text-xs font-bold text-[#4A0E4E] break-all">
                    {studentCard
                      ? studentCard.name
                      : "Choose your ID card image"}
                  </span>

                  <span className="text-[10px] text-gray-400 mt-2">
                    JPG, PNG or WebP · Maximum 5MB
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <p className="text-[10px] text-gray-400 leading-relaxed">
                Your student ID will only be used for identity verification
                and administrator review.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-full bg-[#4A0E4E] hover:bg-[#7A3A7D] text-white text-sm font-bold disabled:opacity-50 transition"
              >
                {submitting ? "Submitting..." : "Submit for Verification"}
              </button>
            </form>
          )}
        </section>

        {/* Feedback */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-xs">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 text-xs">
            {success}
          </div>
        )}

      </main>
    </div>
  );
}
