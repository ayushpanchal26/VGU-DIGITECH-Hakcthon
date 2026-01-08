import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import HospitalDashboard from "./pages/HospitalDashboard";
import DiagnosticLayout from "./layout/DiagnosticLayout";
import HomeDashboard from "./pages/diagnostic/HomeDashboard";
import Billing from "./pages/diagnostic/Billing";
import UploadReport from "./pages/diagnostic/UploadReports";

/*
 * Top level routing configuration for the Smart Health application.
 *
 * The application supports multiple user roles (patient, doctor, hospital,
 * diagnostic). Depending on the authenticated user's role selected at
 * login, the user is redirected to the appropriate dashboard. Each
 * dashboard lives under its own route. The diagnostic module makes
 * use of nested routing to display subpages such as billing and report
 * uploads under the `/diagnostic` path.
 */
export default function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Patient dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Doctor dashboard */}
      <Route path="/doctor" element={<DoctorDashboard />} />

      {/* Hospital admin dashboard */}
      <Route path="/hospital" element={<HospitalDashboard />} />

      {/* Diagnostic centre dashboard with nested routes */}
      <Route path="/diagnostic" element={<DiagnosticLayout />}>
        <Route index element={<HomeDashboard />} />
        <Route path="billing" element={<Billing />} />
        <Route path="upload" element={<UploadReport />} />
      </Route>
    </Routes>
  );
}