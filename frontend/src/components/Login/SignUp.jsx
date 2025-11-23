
import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../../../context/user.context";
import axios from "../config/axios.js";

export default function PastelSplitSignupPage() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await axios.post("/users/register", {
        firstname,
        lastname,
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
      navigate("/chat-bot");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF9F6] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl bg-white rounded-[32px] shadow-[0_18px_60px_rgba(0,0,0,0.12)] overflow-hidden border border-[#F2E9F9] flex flex-col md:flex-row">
        {/* Signup panel */}
        <div className="md:w-1/2 w-full px-8 py-8 md:px-10 md:py-12 bg-white">
          <h1 className="text-2xl md:text-3xl font-semibold text-[#3A1F47] mb-2">Create Account</h1>
          <p className="text-sm text-[#6B4E72]/80 mb-6">Sign up to continue.</p>

          {error && (
            <div className="mb-4 text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg p-2">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="flex w-full gap-4 mb-5">
              {/* First Name */}
              <div className="w-1/2">
                <label className="block text-xs font-medium text-[#6B4E72] mb-1.5">First Name</label>
                <input
                  type="text"
                  value={firstname}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  placeholder="Enter your First Name"
                  className="w-full rounded-xl border border-[#FFCBDD] bg-[#FFF2F8] px-4 py-3 text-sm text-[#3A1F47] focus:outline-none focus:ring-2 focus:ring-[#FFCBDD]"
                />
              </div>

              {/* Last Name */}
              <div className="w-1/2">
                <label className="block text-xs font-medium text-[#6B4E72] mb-1.5">Last Name</label>
                <input
                  type="text"
                  value={lastname}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  placeholder="Enter your Last Name"
                  className="w-full rounded-xl border border-[#FFCBDD] bg-[#FFF2F8] px-4 py-3 text-sm text-[#3A1F47] focus:outline-none focus:ring-2 focus:ring-[#FFCBDD]"
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="block text-xs font-medium text-[#6B4E72] mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="w-full rounded-xl border border-[#FFCBDD] bg-[#FFF2F8] px-4 py-3 text-sm text-[#3A1F47] focus:outline-none focus:ring-2 focus:ring-[#FFCBDD]"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-[#6B4E72] mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#FFCBDD] bg-[#FFF2F8] px-4 py-3 text-sm text-[#3A1F47] focus:outline-none focus:ring-2 focus:ring-[#FFCBDD]"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-full bg-[#FFCBDD] text-[#3A1F47] py-3 text-sm font-semibold shadow-[0_10px_30px_rgba(201,74,127,0.25)] hover:bg-[#FFB7D5] transition mb-5"
              onClick={handleSubmit}
            >
              Sign Up
            </button>
          </form>

          <div className="flex items-center gap-3 mb-5 text-xs text-[#B5A5C1]">
            <span className="h-px flex-1 bg-[#F1E6FF]" />
            <span>Or continue with</span>
            <span className="h-px flex-1 bg-[#F1E6FF]" />
          </div>

          {/* Google Button */}
          <button className="w-full rounded-full border border-[#E7D6FF] bg-white py-3 text-sm text-[#3A1F47] flex items-center justify-center gap-2 hover:bg-[#FFF2F8] transition">
            <span className="h-5 w-5 rounded-full bg-[#FFCBDD] flex items-center justify-center text-[11px] font-bold text-[#3A1F47]">G</span>
            <span>Continue with Google</span>
          </button>

          <p className="mt-6 text-xs text-[#6B4E72]/80 text-center">
            Already have an account?{' '}
            <Link to="/login">
              <button className="text-[#C94A7F] hover:underline">Login here</button>
            </Link>
          </p>
        </div>

        {/* Right Visual Panel */}
        <div className="relative md:w-1/2 w-full min-h-[320px] md:min-h-[520px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://i.pinimg.com/1200x/0f/42/a3/0f42a339ff82a4626e34f391399742c8.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FFCBDD]/80 via-[#FFF9F6]/40 to-[#E7D6FF]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />

          <div className="relative z-10 flex items-center justify-between px-8 pt-6 text-white/90">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-white/90 flex items-center justify-center">
                <span className="text-xs font-bold text-[#C94A7F]">CB</span>
              </div>
              <span className="text-sm font-medium tracking-tight">ChatBot Studio</span>
            </div>
            <Link to="/">
              <button className="text-xs opacity-80 hover:opacity-100">← Back to website</button>
            </Link>
          </div>

          <div className="relative z-10 h-full flex flex-col justify-center px-8 pb-12 text-white">
            <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-3 pt-4">
              Your University Support,<br />Powered by AI.
            </h2>
            <p className="text-sm md:text-[15px] text-white/85 max-w-md">
              Get help with academics, applications, hostel queries, fees, or any campus issue — instantly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}