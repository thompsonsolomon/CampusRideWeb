
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  onAuthStateChanged,
  reload,
  sendEmailVerification,
} from "firebase/auth";
import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "../../Helpers/firebase";

import {
  FaEnvelope,
  FaCheckCircle,
  FaArrowLeft,
  FaRedo,
} from "react-icons/fa";

export default function VerifyEmail() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Listen for the currently authenticated user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setChecking(false);
    });

    return () => unsubscribe();
  }, []);

  // Check whether the email has been verified
  const handleCheckVerification = async () => {
    if (!auth.currentUser) {
      setError("Your session has expired. Please sign in again.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      await reload(auth.currentUser);

      const currentUser = auth.currentUser;

      if (currentUser.emailVerified) {
        // Sync verification status with Firestore
        await setDoc(
          doc(db, "users", currentUser.uid),
          {
            emailVerified: true,
            emailVerifiedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );

        setMessage("Your email has been verified successfully!");

        setTimeout(() => {
          navigate("/", { replace: true });
        }, 1200);

      } else {
        setError(
          "Your email hasn't been verified yet. Please check your inbox and try again."
        );
      }

    } catch (err) {
      console.error("Verification check error:", err);
      setError("Unable to check verification status. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Resend verification email
  const handleResendEmail = async () => {
    if (!auth.currentUser) {
      setError("Your session has expired. Please sign in again.");
      return;
    }

    try {
      setResending(true);
      setError("");
      setMessage("");

      await sendEmailVerification(auth.currentUser);

      setMessage("A new verification email has been sent. Please check your inbox.");

    } catch (err) {
      console.error("Resend verification error:", err);

      if (err.code === "auth/too-many-requests") {
        setError("Too many requests. Please wait a little before trying again.");
      } else {
        setError("Unable to send verification email. Please try again.");
      }
    } finally {
      setResending(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-9 h-9 border-4 border-[#F3E9FA] border-t-[#4A0E4E] rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-[#F3E9FA] flex items-center justify-center mb-5">
          <FaEnvelope className="text-3xl text-[#4A0E4E]" />
        </div>

        <h1 className="text-2xl font-bold text-[#241C26]">
          Sign in to continue
        </h1>

        <p className="text-sm text-gray-500 mt-2 max-w-sm">
          Please sign in to access your email verification page.
        </p>

        <Link
          to="/auth/login"
          className="mt-6 bg-[#4A0E4E] text-white px-8 py-3 rounded-full font-semibold"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-5 py-10">

      {/* Back button */}
      <div className="w-full max-w-md mb-10">
        <button
          onClick={() => navigate(-1)}
          className="w-11 h-11 rounded-full bg-[#F8F4FA] flex items-center justify-center text-[#4A0E4E] hover:bg-[#F3E9FA] transition"
        >
          <FaArrowLeft />
        </button>
      </div>

      {/* Email illustration */}
      <div className="relative w-32 h-32 rounded-full bg-[#F8F1FC] flex items-center justify-center mb-8">
        <div className="absolute w-24 h-24 rounded-full bg-[#F3E9FA]" />

        <FaEnvelope className="relative z-10 text-[55px] text-[#4A0E4E]" />

        <div className="absolute -right-1 bottom-2 w-10 h-10 rounded-full bg-[#4A0E4E] border-4 border-white flex items-center justify-center">
          <FaCheckCircle className="text-white text-sm" />
        </div>
      </div>

      {/* Heading */}
      <div className="w-full max-w-md text-center">
        <p className="text-xs font-bold tracking-[2px] text-[#7A3A7D] uppercase">
          Almost there!
        </p>

        <h1 className="text-[28px] sm:text-[32px] font-extrabold text-[#241C26] mt-3">
          Verify your email
        </h1>

        <p className="text-sm text-gray-500 leading-relaxed mt-3">
          We've sent a verification link to your email address.
          Please open the email and click the link to activate your account.
        </p>

        {/* Email address */}
        <div className="mt-6 p-4 rounded-2xl bg-[#F8F4FA] border border-[#F0E8F3]">
          <p className="text-[11px] text-gray-400 mb-1">
            Verification email sent to
          </p>

          <p className="text-sm font-bold text-[#4A0E4E] break-all">
            {user.email}
          </p>
        </div>

        {/* Success message */}
        {message && (
          <div className="mt-5 bg-green-50 border border-green-200 text-green-700 text-xs rounded-xl p-3">
            {message}
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="mt-5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl p-3">
            {error}
          </div>
        )}

        {/* Check verification */}
        <button
          onClick={handleCheckVerification}
          disabled={loading}
          className="w-full mt-7 bg-[#4A0E4E] hover:bg-[#7A3A7D] disabled:opacity-60 text-white py-4 rounded-full font-semibold transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Checking...
            </>
          ) : (
            "I've Verified My Email"
          )}
        </button>

        {/* Resend email */}
        <button
          onClick={handleResendEmail}
          disabled={resending}
          className="mt-5 text-sm font-semibold text-[#4A0E4E] flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
        >
          <FaRedo className={resending ? "animate-spin" : ""} />
          {resending ? "Sending..." : "Resend Verification Email"}
        </button>

        <p className="text-xs text-gray-400 mt-7 leading-relaxed">
          Can't find the email? Check your spam or junk folder.
          Make sure you're checking the correct email address.
        </p>
      </div>
    </div>
  );
}
