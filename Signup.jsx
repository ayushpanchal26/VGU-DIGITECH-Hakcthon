import { useState } from "react";
import { registerUser } from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    setError("");

    if (!form.name || !form.phone || !form.password) {
      setError("Name, phone and password are required");
      return;
    }

    try {
      const data = await registerUser(form);

      // ✅ New OR existing user → redirect
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");
      } else {
        setError(data.message || "Registration failed");
      }

    } catch {
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-white to-slate-100">

      {/* LEFT */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center px-20">
        <h1 className="text-5xl font-bold mb-6">
          Create Your <span className="text-blue-600">Health ID</span>
        </h1>
        <p className="text-slate-600 max-w-md">
          One secure Health ID to access doctors, hospitals, labs and records.
        </p>
      </div>

      {/* RIGHT */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl w-[420px] shadow-lg">

          <h2 className="text-2xl font-semibold mb-6">Register Patient</h2>

          {["name", "age", "gender", "phone"].map((field) => (
            <input
              key={field}
              name={field}
              type={field === "age" ? "number" : "text"}
              placeholder={field.toUpperCase()}
              className="w-full mb-3 p-3 border rounded-lg"
              onChange={handleChange}
            />
          ))}

          {/* PASSWORD */}
          <input
            name="password"
            type="password"
            placeholder="Create Password"
            className="w-full mb-3 p-3 border rounded-lg"
            onChange={handleChange}
          />

          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          <button
            onClick={handleSignup}
            className="w-full py-3 bg-blue-600 text-white rounded-lg"
          >
            Create Health ID
          </button>

          <p className="text-sm text-center mt-4">
            Already registered?{" "}
            <Link to="/" className="text-blue-600 font-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
