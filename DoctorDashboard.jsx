import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getDoctorTodayAppointments,
  getDoctorPatientRecord,
  postDoctorPrescription
} from "../services/api";
import Chatbot from "../components/Chatbot";

/*
 * Doctor Dashboard
 *
 * Provides a simple interface for doctors to view today's appointments,
 * search for patients by health ID, view their medical records and
 * submit prescriptions. The dashboard layout mirrors the patient
 * dashboard with a sidebar for navigation and a main content area.
 */
export default function DoctorDashboard() {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("user");
  const [doctor, setDoctor] = useState(null);
  const [activeTab, setActiveTab] = useState("TODAY");
  const [appointments, setAppointments] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [patientRecord, setPatientRecord] = useState(null);
  const [notifications, setNotifications] = useState([]);
  // Prescription form state
  const [diagnosis, setDiagnosis] = useState("");
  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", duration: "" }
  ]);
  const [requestLab, setRequestLab] = useState(false);
  const [prescriptionStatus, setPrescriptionStatus] = useState("");

  // On mount, load doctor data and today's appointments
  useEffect(() => {
    if (!storedUser) {
      navigate("/");
      return;
    }
    const userObj = JSON.parse(storedUser);
    setDoctor(userObj);
    // fetch today's appointments
    async function fetchData() {
      try {
        const res = await getDoctorTodayAppointments(userObj.doctorId || "D1");
        // Some backends wrap data in { appointments }, others return array
        setAppointments(res.appointments || res);
        // Example notification
        setNotifications([
          {
            id: 1,
            text: "New lab report uploaded for patient HID-8821"
          },
          {
            id: 2,
            text: "Patient HID-9921 requested prescription refill"
          }
        ]);
      } catch {
        setAppointments([]);
      }
    }
    fetchData();
  }, [navigate, storedUser]);

  // Search patient by health ID
  const handleSearch = async () => {
    if (!searchId.trim()) return;
    try {
      const data = await getDoctorPatientRecord(searchId.trim());
      setPatientRecord(data);
    } catch {
      setPatientRecord({ error: "Patient not found" });
    }
  };

  // Add another medicine row
  const addMedicineRow = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  };

  // Update medicine fields
  const updateMedicine = (index, field, value) => {
    const updated = medicines.map((m, i) =>
      i === index ? { ...m, [field]: value } : m
    );
    setMedicines(updated);
  };

  // Submit prescription
  const handleSubmitPrescription = async () => {
    setPrescriptionStatus("");
    if (!patientRecord || patientRecord.error) {
      setPrescriptionStatus("Please search and load a valid patient first.");
      return;
    }
    if (!diagnosis.trim()) {
      setPrescriptionStatus("Please enter a diagnosis.");
      return;
    }
    try {
      const payload = {
        patientId: searchId.trim(),
        doctorId: doctor.doctorId || "D1",
        diagnosis,
        medicines,
        requestLab
      };
      const res = await postDoctorPrescription(payload);
      setPrescriptionStatus(res.message || "Prescription submitted successfully.");
      // Reset form
      setDiagnosis("");
      setMedicines([{ name: "", dosage: "", duration: "" }]);
      setRequestLab(false);
    } catch {
      setPrescriptionStatus("Failed to submit prescription.");
    }
  };

  if (!doctor) return null;

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 px-6 py-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">DR</div>
            <div>
              <p className="font-semibold text-slate-800">Doctor Panel</p>
              <p className="text-xs text-slate-400">Smart Health</p>
            </div>
          </div>
          {[
            ["TODAY", "Today's Appointments"],
            ["SEARCH", "Search Patient"],
            ["NOTIFY", "Notifications"]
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

      {/* Main content */}
      <main className="flex-1 p-10 relative">
        {/* Greetings */}
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Welcome, {doctor.name || "Doctor"}</h1>

        {/* Today's appointments */}
        {activeTab === "TODAY" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">Today's Appointments</h2>
            {appointments && appointments.length > 0 ? (
              <ul className="space-y-3">
                {appointments.map((appt, index) => (
                  <li
                    key={index}
                    className="bg-white p-4 rounded-xl border shadow-sm flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">{appt.patientName || appt.name || "Patient"}</p>
                      <p className="text-sm text-slate-500">{appt.time || "--:--"}</p>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">{appt.healthId || "N/A"}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-500">No appointments scheduled for today.</p>
            )}
          </div>
        )}

        {/* Search patient */}
        {activeTab === "SEARCH" && (
          <div className="space-y-6">
            <div className="max-w-md">
              <label className="block text-sm font-medium text-slate-700 mb-1">Search Patient by Health ID</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="Enter Health ID (e.g. HID-1234)"
                  className="flex-1 p-3 border rounded-lg"
                />
                <button
                  onClick={handleSearch}
                  className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-500"
                >
                  Search
                </button>
              </div>
            </div>
            {/* Patient record */}
            {patientRecord && !patientRecord.error && (
              <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
                <h3 className="text-lg font-semibold">Patient Summary</h3>
                <p className="text-sm">Age: {patientRecord.summary?.age || "N/A"}</p>
                <p className="text-sm">Blood Group: {patientRecord.summary?.bloodGroup || "N/A"}</p>
                <p className="text-sm">Allergies: {patientRecord.summary?.allergies || "None"}</p>

                {/* Tabs */}
                <div>
                  <h4 className="font-medium mb-2">History</h4>
                  {patientRecord.history && patientRecord.history.length ? (
                    <ul className="list-disc list-inside text-sm space-y-1">
                      {patientRecord.history.map((h, idx) => (
                        <li key={idx}>{h}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 text-sm">No past visits.</p>
                  )}
                </div>
                <div>
                  <h4 className="font-medium mb-2">Prescriptions</h4>
                  {patientRecord.prescriptions && patientRecord.prescriptions.length ? (
                    <ul className="list-disc list-inside text-sm space-y-1">
                      {patientRecord.prescriptions.map((p, idx) => (
                        <li key={idx}>{p.date}: {p.medicines.map((m) => `${m.name} (${m.dosage})`).join(", ")}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 text-sm">No prescriptions found.</p>
                  )}
                </div>
                <div>
                  <h4 className="font-medium mb-2">Reports</h4>
                  {patientRecord.reports && patientRecord.reports.length ? (
                    <ul className="list-disc list-inside text-sm space-y-1">
                      {patientRecord.reports.map((r, idx) => (
                        <li key={idx}>{r.date}: {r.test} – {r.result}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 text-sm">No reports found.</p>
                  )}
                </div>

                {/* Prescription form */}
                <div className="pt-4 border-t">
                  <h3 className="text-lg font-semibold mb-3">Write Prescription</h3>
                  <label className="block text-sm mb-1 font-medium text-slate-700">Diagnosis</label>
                  <textarea
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    className="w-full p-3 border rounded-lg mb-3"
                    placeholder="Enter diagnosis notes"
                  ></textarea>
                  <h4 className="font-medium mb-2">Medicines</h4>
                  {medicines.map((m, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={m.name}
                        onChange={(e) => updateMedicine(idx, "name", e.target.value)}
                        placeholder="Medicine"
                        className="flex-1 p-2 border rounded"
                      />
                      <input
                        type="text"
                        value={m.dosage}
                        onChange={(e) => updateMedicine(idx, "dosage", e.target.value)}
                        placeholder="Dosage"
                        className="flex-1 p-2 border rounded"
                      />
                      <input
                        type="text"
                        value={m.duration}
                        onChange={(e) => updateMedicine(idx, "duration", e.target.value)}
                        placeholder="Duration"
                        className="flex-1 p-2 border rounded"
                      />
                    </div>
                  ))}
                  <button
                    onClick={addMedicineRow}
                    className="text-sm text-blue-600 hover:underline mb-3"
                  >
                    + Add Medicine
                  </button>
                  <label className="flex items-center gap-2 mb-3">
                    <input
                      type="checkbox"
                      checked={requestLab}
                      onChange={(e) => setRequestLab(e.target.checked)}
                    />
                    Request Lab Test
                  </label>
                  {prescriptionStatus && (
                    <p className="text-sm text-green-600 mb-2">{prescriptionStatus}</p>
                  )}
                  <button
                    onClick={handleSubmitPrescription}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg"
                  >
                    Submit Prescription
                  </button>
                </div>
              </div>
            )}
            {patientRecord && patientRecord.error && (
              <p className="text-red-500">{patientRecord.error}</p>
            )}
          </div>
        )}

        {/* Notifications */}
        {activeTab === "NOTIFY" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">Notifications</h2>
            {notifications && notifications.length > 0 ? (
              <ul className="space-y-3">
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className="bg-white p-4 rounded-xl border shadow-sm flex items-start gap-3"
                  >
                    <span className="text-blue-600 mt-1">🔔</span>
                    <p className="flex-1 text-sm text-slate-700">{n.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-500">No new notifications.</p>
            )}
          </div>
        )}

        {/* Chatbot */}
        <Chatbot />
      </main>
    </div>
  );
}