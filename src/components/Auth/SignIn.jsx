
import { useState } from "react";
import AuthInput from "../common/AuthInput";
import { Link, useNavigate } from "react-router-dom";
import GetStarted from "../../assets/images/get-started.png";
import { loginWithEmail } from "../../utils/authUtils";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await loginWithEmail(email.trim(), password);

      navigate("/");
    } catch (err) {
      setError(
        err.code === "auth/invalid-credential"
          ? "Incorrect email or password."
          : err.message || "Unable to sign in. Please try again."
      );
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
          alt="Campus Ride welcome"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent" />

        <div className="absolute bottom-10 left-0 px-6 sm:px-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Welcome 👋
          </h1>
          <p className="text-gray-600 mt-2">
            Sign in to continue your campus ride.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="w-full flex items-center justify-center px-5">
        <form
          onSubmit={handleSignIn}
          className="flex w-full max-w-md flex-col gap-5"
        >
          <AuthInput
            label="Email"
            type="email"
            placeholder="you@school.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <AuthInput
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex justify-end">
            <Link
              to="/auth/forgot-password"
              className="text-sm text-[#7A3A7D] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-[#4A0E4E] hover:bg-[#7A3A7D] disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-full text-lg font-semibold mt-2 transition-colors"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>

      {/* Footer */}
      <div className="mt-auto py-10 text-center px-4">
        <p className="text-gray-500">
          Don’t have an account?{" "}
          <Link
            to="/auth/signup"
            className="text-[#4A0E4E] font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
