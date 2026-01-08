import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MedicalHistory from "./MedicalHistory";
import MyFamily from "./MyFamily";
import FamilyRequests from "./FamilyRequests";
import Chatbot from "../components/Chatbot";
import { bookAppointment, bookAmbulance } from "../services/api";

/*
 * Patient Dashboard
 *
 * This component implements the main patient experience in the Smart Health
 * application. It provides an overview of recent activity, appointment
 * booking, medical records, family access management and emergency
 * services. Health trend analytics are visualised using Chart.js and
 * emergency tracking uses a Leaflet map to simulate ambulance movement.
 */
export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("HOME");

  // Chart related state
  const [healthTrends, setHealthTrends] = useState(null);
  const chartRef = useRef(null);

  // Appointment booking state
  const hospitals = [
    { id: "H1", name: "City Care Hospital" },
    { id: "H2", name: "Apollo Hospital" }
  ];
  const doctorsByHospital = {
    H1: [
      { id: "D1", name: "Dr. Anjali Sharma" },
      { id: "D2", name: "Dr. Rajesh Kumar" }
    ],
    H2: [
      { id: "D3", name: "Dr. Ramesh Verma" },
      { id: "D4", name: "Dr. Priya Singh" }
    ]
  };
  const [selectedHospital, setSelectedHospital] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");

  // Emergency state
  const [emergencyActive, setEmergencyActive] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) {
      navigate("/");
    } else {
      setUser(JSON.parse(stored));
    }
  }, [navigate]);

  // Generate dummy health trend data on mount
  useEffect(() => {
    const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    const weight = labels.map(() => 60 + Math.floor(Math.random() * 10));
    const systolic = labels.map(() => 110 + Math.floor(Math.random() * 20));
    const diastolic = labels.map(() => 70 + Math.floor(Math.random() * 10));
    setHealthTrends({ labels, weight, systolic, diastolic });
  }, []);

  // Draw Chart.js line chart when healthTrends updates
  useEffect(() => {
    if (!healthTrends || !window.Chart || !chartRef.current) return;
    const ctx = chartRef.current.getContext("2d");
    // Clean up existing chart instance if present
    if (chartRef.current._chartInstance) {
      chartRef.current._chartInstance.destroy();
    }
    chartRef.current._chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: healthTrends.labels,
        datasets: [
          {
            label: "Weight (kg)",
            data: healthTrends.weight,
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            tension: 0.4
          },
          {
            label: "Systolic BP", 
            data: healthTrends.systolic,
            borderColor: "#ef4444",
            backgroundColor: "rgba(239, 68, 68, 0.1)",
            tension: 0.4
          },
          {
            label: "Diastolic BP",
            data: healthTrends.diastolic,
            borderColor: "#10b981",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom"
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }, [healthTrends]);

  // Draw map and simulate ambulance movement when emergencyActive is true
  useEffect(() => {
    if (!emergencyActive) return;
    const L = window.L;
    // Ensure Leaflet is loaded
    if (!L) return;
    // If map container already has a map instance, reset
    const container = document.getElementById("emergency-map");
    if (container && container._leaflet_id) {
      try {
        container._leaflet_id = null;
      } catch {}
    }
    const userLatLng = [26.9124, 75.7873]; // Jaipur coordinates
    const startingPoint = [26.9191, 75.7836];
    const route = [
      startingPoint,
      [26.918, 75.7842],
      [26.916, 75.7852],
      [26.914, 75.7865],
      userLatLng
    ];
    const map = L.map("emergency-map").setView(userLatLng, 13);
    L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: "&copy; <a href='https://openstreetmap.org'>OpenStreetMap</a> contributors"
      }
    ).addTo(map);
    const ambulanceIcon = L.icon({
      iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
    const marker = L.marker(startingPoint, { icon: ambulanceIcon }).addTo(map);
    let index = 1;
    const interval = setInterval(() => {
      marker.setLatLng(route[index]);
      index += 1;
      if (index >= route.length) {
        clearInterval(interval);
      }
    }, 2000);
    // Cleanup on unmount
    return () => clearInterval(interval);
  }, [emergencyActive]);

  // Handler to book appointment
  const handleBookAppointment = async () => {
    setBookingMessage("");
    if (!selectedHospital || !selectedDoctor || !appointmentDate || !appointmentTime) {
      setBookingMessage("Please fill in all fields to book an appointment.");
      return;
    }
    try {
      const appointmentDateTime = `${appointmentDate}T${appointmentTime}`;
      const res = await bookAppointment({
        healthId: user.healthId,
        doctorId: selectedDoctor,
        appointmentDate: appointmentDateTime
      });
      if (res.message) {
        setBookingMessage("Appointment booked successfully.");
      } else {
        setBookingMessage(res.message || "Failed to book appointment.");
      }
      // Reset fields
      setSelectedHospital("");
      setSelectedDoctor("");
      setAppointmentDate("");
      setAppointmentTime("");
    } catch (err) {
      setBookingMessage("Server error while booking appointment.");
    }
  };

  // Handler to trigger emergency and dispatch ambulance
  const handleTriggerEmergency = async () => {
    setActiveTab("EMERGENCY");
    setEmergencyActive(true);
    try {
      await bookAmbulance({ healthId: user.healthId });
    } catch {
      // Ignore backend errors for demo
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 px-6 py-8 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
              SH
            </div>
            <div>
              <p className="font-semibold text-slate-800">Smart Health</p>
              <p className="text-xs text-slate-400">ABHA CONNECT</p>
            </div>
          </div>
          {/* Navigation buttons */}
          {[
            ["HOME", "Overview"],
            ["APPOINTMENT", "Book Appointment"],
            ["RECORDS", "Medical History"],
            ["FAMILY", "My Family"],
            ["REQUESTS", "Family Requests"],
            ["EMERGENCY", "Emergency"]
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
        {/* Logout */}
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
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Hello, {user.name} 👋</h1>
            <p className="text-sm text-slate-500 mt-1">
              Health ID: <span className="font-medium">{user.healthId}</span>
            </p>
          </div>
          <button
            onClick={handleTriggerEmergency}
            className="px-6 py-3 bg-red-500 text-white rounded-xl font-semibold shadow hover:bg-red-600"
          >
            🚨 Emergency
          </button>
        </div>

        {/* Home (Overview) */}
        {activeTab === "HOME" && (
          <>
            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
              {[
                ["Appointments", "3"],
                ["Prescriptions", "5"],
                ["Lab Reports", "2"],
                ["Emergency Ready", "Yes"]
              ].map(([title, value]) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
                >
                  <p className="text-sm text-slate-500">{title}</p>
                  <h2 className="text-3xl font-bold text-slate-800 mt-2">{value}</h2>
                </div>
              ))}
            </div>
            {/* Health trends and next appointment */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chart */}
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Health Trends</h2>
                <div className="h-60">
                  <canvas ref={chartRef} className="w-full h-full"></canvas>
                </div>
              </div>
              {/* Next appointment */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold mb-4">Next Appointment</h2>
                  <p className="text-sm text-slate-600">Dr. Rakesh Kumar</p>
                  <p className="text-xs text-slate-400 mb-4">General Physician</p>
                  <p className="font-medium text-slate-800">22 Dec, 11:00 AM</p>
                </div>
                <button className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg">Join Consultation</button>
              </div>
            </div>
          </>
        )}

        {/* Appointment booking */}
        {activeTab === "APPOINTMENT" && (
          <div className="max-w-xl bg-white p-8 rounded-2xl border shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Book Appointment</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-600">Hospital</label>
                <select
                  value={selectedHospital}
                  onChange={(e) => {
                    setSelectedHospital(e.target.value);
                    setSelectedDoctor("");
                  }}
                  className="w-full p-3 border rounded-lg"
                >
                  <option value="">-- Choose Hospital --</option>
                  {hospitals.map((h) => (
                    <option key={h.id} value={h.id}>{h.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-600">Doctor</label>
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  disabled={!selectedHospital}
                  className="w-full p-3 border rounded-lg disabled:opacity-50"
                >
                  <option value="">-- Choose Doctor --</option>
                  {selectedHospital &&
                    doctorsByHospital[selectedHospital].map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-600">Date</label>
                <input
                  type="date"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-600">Time</label>
                <input
                  type="time"
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              {bookingMessage && <p className="text-sm text-slate-600">{bookingMessage}</p>}
              <button
                onClick={handleBookAppointment}
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        )}

        {/* Medical history */}
        {activeTab === "RECORDS" && <MedicalHistory user={user} />}

        {/* My family */}
        {activeTab === "FAMILY" && <MyFamily user={user} />}

        {/* Family requests */}
        {activeTab === "REQUESTS" && <FamilyRequests user={user} />}

        {/* Emergency */}
        {activeTab === "EMERGENCY" && (
          <div className="bg-red-50 border border-red-200 p-6 rounded-2xl">
            {emergencyActive ? (
              <div>
                <h2 className="text-xl font-bold text-red-600 mb-3">Emergency Mode Active</h2>
                <p className="text-red-500 mb-2">An ambulance has been dispatched to your location.</p>
                <p className="mb-4 text-slate-700">Track the ambulance on the map below.</p>
                <div id="emergency-map" className="h-64 w-full rounded-xl overflow-hidden"></div>
              </div>
            ) : (
              <div className="text-center">
                <h2 className="text-xl font-bold text-red-600 mb-3">Need Help?</h2>
                <p className="text-slate-700 mb-4">
                  Press the emergency button in the header to dispatch an ambulance to your location.
                </p>
                <button
                  onClick={handleTriggerEmergency}
                  className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600"
                >
                  🚨 Dispatch Ambulance
                </button>
              </div>
            )}
          </div>
        )}

        {/* Chatbot floating button */}
        <Chatbot />
      </main>
    </div>
  );
}