
import { useState } from "react";
import AuthInput from "../common/AuthInput";
import { Link } from "react-router-dom";
import GetStarted from "../../assets/images/get-started.png";
import { resetPassword } from "../../utils/authUtils";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const result = await resetPassword(email.trim());

      if (!result.success) {
        setError(result.error);
        return;
      }

      setSuccess(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* Header */}
      <div className="relative mb-10">
        <img
          src={GetStarted}
          className="w-full h-[200px] sm:h-[470px] object-cover"
          alt="Campus Ride"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent" />

        <div className="absolute bottom-10 left-0 px-6 sm:px-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Forgot Password?
          </h1>

          <p className="text-gray-900 mt-2">
            Don't worry, we'll help you get back on the road.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="w-full flex items-center justify-center px-5">
        <form
          onSubmit={handleResetPassword}
          className="flex w-full max-w-md flex-col gap-5"
        >

          <div className="mb-2">
            <p className="text-gray-600 leading-7">
              Enter the email address associated with your Campus Ride
              account. We'll send you a link to reset your password.
            </p>
          </div>

          <AuthInput
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@school.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3">
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl p-4">
              <p className="font-semibold mb-1">
                Reset link sent successfully!
              </p>

              <p>
                Check your inbox for the password reset email. Don't forget
                to check your spam folder.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-[#4A0E4E] hover:bg-[#7A3A7D] disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-full text-lg font-semibold mt-2 transition-colors"
          >
            {loading ? "Sending Reset Link..." : "Send Reset Link"}
          </button>

          <Link
            to="/auth/login"
            className="text-center text-sm text-[#7A3A7D] font-semibold hover:underline mt-2"
          >
            ← Back to Sign In
          </Link>

        </form>
      </div>

      {/* Footer */}
      <div className="mt-auto py-10 text-center px-4">
        <p className="text-gray-500 text-sm">
          Need help accessing your account?
          <span className="text-[#4A0E4E] font-semibold ml-1">
            Campus Ride Support
          </span>
        </p>
      </div>

    </div>
  );
}
