import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getHospitalDashboardStats,
  postHospitalAdmission,
  getUserByHealthId,
  getAmbulanceStatus
} from "../services/api";
import Chatbot from "../components/Chatbot";

/*
 * Hospital Dashboard
 *
 * Gives hospital administrators an overview of operational metrics,
 * a form to admit or discharge patients, and a live ambulance monitor.
 * Stats are fetched from a mocked API endpoint. Ambulance monitor
 * reuses the emergency map simulation from the patient dashboard.
 */
export default function HospitalDashboard() {
  const navigate = useNavigate();
  const stored = localStorage.getItem("user");
  const [admin, setAdmin] = useState(null);
  const [activeTab, setActiveTab] = useState("DASHBOARD");
  const [stats, setStats] = useState({
    opds: 0,
    admissions: 0,
    ambulances: 0,
    doctorAvailability: 0,
    emergencyAlerts: 0
  });
  const [healthId, setHealthId] = useState("");
  const [patientInfo, setPatientInfo] = useState(null);
  const [bedNumber, setBedNumber] = useState("");
  const [dischargeSummary, setDischargeSummary] = useState("");
  const [admissionStatus, setAdmissionStatus] = useState("");
  const [ambulanceMonitor, setAmbulanceMonitor] = useState(null);

  // Load admin and fetch stats on mount
  useEffect(() => {
    if (!stored) {
      navigate("/");
      return;
    }
    setAdmin(JSON.parse(stored));
    async function fetchStats() {
      try {
        const res = await getHospitalDashboardStats();
        setStats(res);
      } catch {
        // keep defaults
      }
    }
    fetchStats();
  }, [navigate, stored]);

  // Fetch ambulance status periodically when on ambulance tab
  useEffect(() => {
    if (activeTab !== "AMBULANCE") return;
    let interval;
    const fetchStatus = async () => {
      try {
        const res = await getAmbulanceStatus();
        setAmbulanceMonitor(res);
      } catch {
        setAmbulanceMonitor(null);
      }
    };
    fetchStatus();
    interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, [activeTab]);

  // Fetch patient details for admission form
  const handleFetchPatient = async () => {
    if (!healthId.trim()) return;
    try {
      const res = await getUserByHealthId(healthId.trim());
      setPatientInfo(res);
    } catch {
      setPatientInfo({ error: "Patient not found" });
    }
  };

  // Submit admission/discharge
  const handleSubmitAdmission = async () => {
    setAdmissionStatus("");
    if (!healthId.trim() || !bedNumber.trim()) {
      setAdmissionStatus("Health ID and bed number are required.");
      return;
    }
    try {
      const res = await postHospitalAdmission({ healthId, bedNumber, dischargeSummary });
      setAdmissionStatus(res.message || "Patient admitted successfully.");
      // Reset fields
      setHealthId("");
      setBedNumber("");
      setDischargeSummary("");
      setPatientInfo(null);
    } catch {
      setAdmissionStatus("Failed to admit patient.");
    }
  };

  if (!admin) return null;

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 px-6 py-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">HA</div>
            <div>
              <p className="font-semibold text-slate-800">Hospital Admin</p>
              <p className="text-xs text-slate-400">Smart Health</p>
            </div>
          </div>
          {[
            ["DASHBOARD", "Live Dashboard"],
            ["ADMISSION", "Patient Admission"],
            ["AMBULANCE", "Ambulance Monitor"]
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`w-full text-left px-4 py-3 rounded-xl mb-2 text-sm font-medium transition ${
                activeTab === key ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
          className="text-sm text-red-500 hover:underline"
        >
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-10 relative">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Welcome, {admin.name || "Admin"}</h1>

        {/* Live Dashboard */}
        {activeTab === "DASHBOARD" && (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <StatCard title="OPD Patients" value={stats.opds} />
            <StatCard title="Admissions" value={stats.admissions} />
            <StatCard title="Ambulances" value={stats.ambulances} />
            <StatCard title="Doctors Available" value={stats.doctorAvailability} />
            <StatCard title="Emergency Alerts" value={stats.emergencyAlerts} />
          </div>
        )}

        {/* Admission form */}
        {activeTab === "ADMISSION" && (
          <div className="max-w-xl bg-white p-6 rounded-2xl border shadow-sm space-y-4">
            <h2 className="text-xl font-semibold">Patient Admission</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Health ID</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={healthId}
                  onChange={(e) => setHealthId(e.target.value)}
                  placeholder="Enter Health ID"
                  className="flex-1 p-3 border rounded-lg"
                />
                <button
                  onClick={handleFetchPatient}
                  className="px-4 bg-blue-600 text-white rounded-lg"
                >
                  Fetch
                </button>
              </div>
              {patientInfo && !patientInfo.error && (
                <div className="mt-3 p-3 bg-slate-100 rounded-lg text-sm">
                  <p><span className="font-medium">Name:</span> {patientInfo.name}</p>
                  <p><span className="font-medium">Age:</span> {patientInfo.age}</p>
                  <p><span className="font-medium">Gender:</span> {patientInfo.gender}</p>
                </div>
              )}
              {patientInfo && patientInfo.error && (
                <p className="text-red-500 text-sm mt-2">{patientInfo.error}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Bed Number</label>
              <input
                type="text"
                value={bedNumber}
                onChange={(e) => setBedNumber(e.target.value)}
                className="w-full p-3 border rounded-lg"
                placeholder="Enter bed/ward number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Discharge Summary (optional)</label>
              <textarea
                value={dischargeSummary}
                onChange={(e) => setDischargeSummary(e.target.value)}
                className="w-full p-3 border rounded-lg h-24"
                placeholder="Enter notes or discharge summary"
              ></textarea>
            </div>
            {admissionStatus && <p className="text-green-600 text-sm">{admissionStatus}</p>}
            <button
              onClick={handleSubmitAdmission}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold"
            >
              Submit Admission
            </button>
          </div>
        )}

        {/* Ambulance monitor */}
        {activeTab === "AMBULANCE" && (
          <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
            <h2 className="text-xl font-semibold">Ambulance Monitor</h2>
            {ambulanceMonitor ? (
              <div className="space-y-3 text-sm">
                <p><span className="font-medium">Status:</span> {ambulanceMonitor.status}</p>
                <p><span className="font-medium">Assigned:</span> {ambulanceMonitor.assigned || "None"}</p>
                <p><span className="font-medium">Location:</span> {ambulanceMonitor.location ? `${ambulanceMonitor.location.lat.toFixed(4)}, ${ambulanceMonitor.location.lon.toFixed(4)}` : "N/A"}</p>
                <p className="text-xs text-slate-500">This information updates every 5 seconds.</p>
              </div>
            ) : (
              <p className="text-slate-500 text-sm">Loading ambulance status...</p>
            )}
          </div>
        )}

        {/* Chatbot */}
        <Chatbot />
      </main>
    </div>
  );
}

// Helper component for stats cards
function StatCard({ title, value }) {
  return (
    <div className="bg-white p-5 rounded-2xl border shadow-sm text-center">
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="text-3xl font-bold text-slate-800 mt-1">{value}</h3>
    </div>
  );
}