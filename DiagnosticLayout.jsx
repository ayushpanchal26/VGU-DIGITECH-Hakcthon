import { NavLink, Outlet } from "react-router-dom";
import Chatbot from "../components/Chatbot";

export default function DiagnosticLayout() {
  return (
    <div className="min-h-screen flex bg-[#0b1220] text-gray-200">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f172a] border-r border-gray-800 px-6 py-8 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
              DC
            </div>
            <div>
              <p className="font-semibold text-white">Diagnostic Center</p>
              <p className="text-xs text-gray-400">Smart Health</p>
            </div>
          </div>

          {/* Navigation */}
          {[
            ["", "Dashboard"],
            ["billing", "Billing"],
            ["upload", "Upload Report"]
          ].map(([path, label]) => (
            <NavLink
              key={label}
              to={`/diagnostic/${path}`}
              end
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl mb-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:bg-[#111827] hover:text-white"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <p className="text-xs text-gray-500">
          © 2025 Smart Health
        </p>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10 relative">
        <Outlet />
        {/* Floating chatbot on diagnostic pages */}
        <Chatbot />
      </main>
    </div>
  );
}
