import { useState } from "react";
import { loginUser } from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [healthId, setHealthId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  /*
   * Handler for the login form submission. In addition to verifying the
   * provided health ID and password with the API, this function stores
   * the selected role so that the user can be redirected to the correct
   * dashboard. When the backend returns a successful response the user
   * object is stored in localStorage along with the selected role.
   */
  const handleLogin = async () => {
    setError("");

    if (!healthId || !password) {
      setError("Please enter Health ID and Password");
      return;
    }

    try {
      const data = await loginUser({ healthId, password });

      if (data.user) {
        // Persist user info and role selection
        const storedUser = { ...data.user, role };
        localStorage.setItem("user", JSON.stringify(storedUser));

        // Redirect based on the selected role
        switch (role) {
          case "doctor":
            navigate("/doctor");
            break;
          case "hospital":
            navigate("/hospital");
            break;
          case "diagnostic":
            navigate("/diagnostic");
            break;
          default:
            navigate("/dashboard");
        }
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (e) {
      setError("Server error during login");
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-white to-slate-100">

      {/* LEFT SECTION */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:flex w-1/2 flex-col justify-center px-20"
      >
        <h1 className="text-5xl font-bold mb-6 text-slate-800 leading-tight">
          Your Health Journey, <br />
          <span className="text-blue-600">Simplified & Secure.</span>
        </h1>

        <p className="text-slate-600 max-w-md text-lg">
          Access medical records, appointments, prescriptions and lab reports
          securely using one unified Health ID.
        </p>


      </motion.div>

      {/* RIGHT SECTION */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative bg-white/90 backdrop-blur rounded-2xl p-8 w-[420px]
                     shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)]
                     border border-slate-200"
        >

          {/* Accent Line */}
          <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl
                          bg-gradient-to-r from-blue-600 to-indigo-600" />

          <h2 className="text-2xl font-semibold text-slate-800 mb-1">
            Welcome back
          </h2>
          <p className="text-slate-500 text-sm mb-6">
            Log in to your Smart Health account
          </p>

          {/* Role Selection */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-3"
          >
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="hospital">Hospital Admin</option>
              <option value="diagnostic">Diagnostic Centre</option>
            </select>
          </motion.div>

          {/* Health ID */}
          <motion.input
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            type="text"
            placeholder="Enter Health ID"
            className="w-full mb-3 p-3 rounded-lg border border-slate-300
                       focus:outline-none focus:ring-2 focus:ring-blue-500
                       focus:border-blue-500 transition"
            value={healthId}
            onChange={(e) => setHealthId(e.target.value)}
          />

          {/* Password */}
          <motion.input
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            type="password"
            placeholder="Enter Password"
            className="w-full mb-4 p-3 rounded-lg border border-slate-300
                       focus:outline-none focus:ring-2 focus:ring-blue-500
                       focus:border-blue-500 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm mb-3"
            >
              {error}
            </motion.p>
          )}

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleLogin}
            className="w-full py-3 rounded-lg text-white font-semibold
                       bg-gradient-to-r from-blue-600 to-indigo-600
                       shadow-md hover:shadow-lg transition"
          >
            Login
          </motion.button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="px-3 text-xs text-slate-400">OR</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Footer */}
          <p className="text-sm text-center text-slate-600">
            Don&apos;t have a Health ID?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-semibold hover:underline"
            >
              Register New Patient
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
