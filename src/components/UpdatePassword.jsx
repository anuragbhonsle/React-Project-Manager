import React, { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
const UpdatePassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      setMsg(error.message);
    } else {
      setMsg("Password updated successfully");
    }

    setLoading(false);
  };

  return (
    <div className="w-screen h-screen relative flex items-center justify-center">
      {/* Background GIF */}
      <div className="absolute w-full h-full overflow-hidden">
        <img
          src="https://i.pinimg.com/originals/fe/e9/55/fee955a4c443424dd55cf8239698291f.gif"
          alt="background"
          className="w-full h-full object-cover filter contrast-125 saturate-120 brightness-90"
        />
        <div className="absolute w-full h-full bg-black/40"></div>
      </div>

      {/* Card */}
      <div className="relative z-10 bg-black/70 p-8 rounded-2xl shadow-xl text-white w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Set New Password
        </h1>

        {msg && <p className="mb-4 text-center text-green-400">{msg}</p>}

        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-700"
            required
          />

          <button
            type={msg === "Password updated successfully" ? "button" : "submit"}
            onClick={() => {
              if (msg === "Password updated successfully") {
                navigate("/login");
              }
            }}
            className="mt-4 px-6 py-3 bg-blue-800 rounded-full font-semibold shadow-lg hover:bg-blue-600 transition-all duration-200"
            disabled={loading}
          >
            {loading
              ? "Updating..."
              : msg === "Password updated successfully"
                ? "Go to Login"
                : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePassword;
