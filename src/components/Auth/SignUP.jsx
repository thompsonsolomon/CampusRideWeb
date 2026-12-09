
import { useState } from "react";
import AuthInput from "../common/AuthInput";
import { Link, useNavigate } from "react-router-dom";
import GetStarted from "../../assets/images/get-started.png";
import { signUpUser } from "../../utils/authUtils";

export default function SignUp() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const result = await signUpUser({
        email: email.trim(),
        password,
        userName: name.trim(),
      });

      if (!result.success) {
        setError(result.error || "Unable to create your account.");
        return;
      }

      // Redirect to email verification
      navigate("/auth/verify-email", {
        replace: true,
        state: {
          email: result.user?.email || email.trim(),
          verificationSent: result.verificationSent,
        },
      });

    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message || "Something went wrong. Please try again.");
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
          className="w-full h-[300px] sm:h-[470px] object-cover"
          alt="Campus Ride welcome"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent" />

        <div className="absolute bottom-10 left-0 px-6 sm:px-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Create Account 👋
          </h1>

          <p className="text-gray-600 mt-2">
            Join Campus Ride and make your campus journeys easier.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="w-full flex items-center justify-center px-5">
        <form
          onSubmit={handleSignUp}
          className="flex w-full max-w-md flex-col gap-5"
        >
          <AuthInput
            label="Full Name"
            name="name"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />

          <AuthInput
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />

          <AuthInput
            label="Password"
            name="password"
            type="password"
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />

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
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
      </div>

      {/* Footer */}
      <div className="mt-auto py-10 text-center px-4">
        <p className="text-gray-500">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="text-[#4A0E4E] font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
