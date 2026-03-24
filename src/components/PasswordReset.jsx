import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient.js";

const PasswordReset = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    const redirectUrl = window.location.origin + "/update-password";
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: redirectUrl, // page where user resets password
    });

    if (error) {
      setErrorMsg(error.message);
    } else {
      setSuccessMsg("Password reset link sent! Check your email");
    }

    setLoading(false);
  };

  return (
    <div className="w-screen h-screen relative flex items-center justify-center">
      <div className="absolute w-full h-full overflow-hidden">
        <img
          src="https://i.pinimg.com/originals/fe/e9/55/fee955a4c443424dd55cf8239698291f.gif"
          alt="background"
          className="w-full h-full object-cover filter contrast-125 saturate-120 brightness-90"
        />
        <div className="absolute w-full h-full bg-black/40"></div>
      </div>

      <div className="relative z-10 bg-black/70 p-8 rounded-2xl text-white w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Password Reset</h1>
        <h2 className="text-sm mb-3">
          Forgot your password? Enter your email and we’ll send you a link to
          reset it.
        </h2>

        {errorMsg && <p className="text-red-400 mb-4">{errorMsg}</p>}
        {successMsg && <p className="text-green-400 mb-4">{successMsg}</p>}

        <form onSubmit={handlePasswordReset} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/30"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 px-6 py-3 bg-blue-800 rounded-full font-semibold hover:bg-blue-600"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p className="mt-4 text-center text-white/70">
          Remembered your password?{" "}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default PasswordReset;
