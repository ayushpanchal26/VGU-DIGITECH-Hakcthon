const BASE_URL = "http://localhost:5000/api";

// ===============================
// 🔐 AUTHENTICATION
// ===============================

// LOGIN USER
export const loginUser = async ({ healthId, password }) => {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ healthId, password })
  });
  return res.json();
};

// REGISTER USER
export const registerUser = async (userData) => {
  const res = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });
  return res.json();
};

// ===============================
// 📅 APPOINTMENTS
// ===============================

export const getUserAppointments = async (healthId) => {
  const res = await fetch(`${BASE_URL}/appointments/user/${healthId}`);
  return res.json();
};

// ===============================
// ⚕️ BOOK APPOINTMENT
// ===============================
// Book a new appointment for a patient. Expects an object with
// healthId (patient), doctorId and appointmentDate (ISO string).
export const bookAppointment = async (appointmentData) => {
  const res = await fetch(`${BASE_URL}/appointments/book`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointmentData)
  });
  return res.json();
};

// ===============================
// 🧾 MEDICAL HISTORY
// ===============================

export const getMedicalHistory = async (healthId) => {
  const res = await fetch(`${BASE_URL}/medical-history/${healthId}`);
  return res.json();
};

// ===============================
// 💊 PRESCRIPTIONS
// ===============================

export const getUserPrescriptions = async (healthId) => {
  const res = await fetch(`${BASE_URL}/prescriptions/user/${healthId}`);
  return res.json();
};

// ===============================
// 👨‍👩‍👧 FAMILY MODULE
// ===============================

// 🔹 Send family access request
export const requestFamilyAccess = async (data) => {
  const res = await fetch(`${BASE_URL}/family/request`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

// 🔹 Get pending requests (for MEMBER)
export const getPendingFamilyRequests = async (healthId) => {
  const res = await fetch(`${BASE_URL}/family/pending/${healthId}`);
  return res.json();
};

// 🔹 Accept / Reject family request
export const updateFamilyRequest = async (healthId, payload) => {
  const res = await fetch(`${BASE_URL}/family/respond/${healthId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload) // { requestId, action }
  });
  return res.json();
};

// 🔹 Get approved family members
export const getMyFamily = async (healthId) => {
  const res = await fetch(`${BASE_URL}/family/${healthId}`);
  return res.json();
};

// ===============================
// 🚨 EMERGENCY (MOCK)
// ===============================

export const triggerEmergency = async () => {
  return {
    status: "ACTIVE",
    ambulance: "Assigned",
    eta: "6 minutes",
    hospital: "City Hospital"
  };
};

// ===============================
// 👤 USER LOOKUP
// ===============================

export const getUserByHealthId = async (healthId) => {
  const res = await fetch(`${BASE_URL}/users/${healthId}`);
  return res.json();
};

/* ===============================
   👨‍⚕️ DOCTOR MODULE
   These API helpers facilitate doctor specific features such as
   fetching today's appointments, retrieving a patient's record and
   submitting a new prescription. All endpoints are mocked on the
   backend to return demo data.
================================ */
// Get today's appointments for a doctor by their ID
export const getDoctorTodayAppointments = async (doctorId) => {
  const res = await fetch(`${BASE_URL}/doctor/${doctorId}/today`);
  return res.json();
};

// Get a patient's complete record (summary/history/prescriptions/reports)
export const getDoctorPatientRecord = async (healthId) => {
  const res = await fetch(`${BASE_URL}/doctor/patient/${healthId}`);
  return res.json();
};

// Submit a new prescription from doctor to patient
export const postDoctorPrescription = async (payload) => {
  const res = await fetch(`${BASE_URL}/doctor/prescription`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
};

/* ===============================
   🏥 HOSPITAL MODULE
   Provides live statistics for hospital admins and allows admission
   actions. Endpoints return mocked data for demonstration.
================================ */
// Get hospital dashboard statistics
export const getHospitalDashboardStats = async () => {
  const res = await fetch(`${BASE_URL}/hospital/dashboard`);
  return res.json();
};

// Admit or discharge a patient in hospital
export const postHospitalAdmission = async (data) => {
  const res = await fetch(`${BASE_URL}/hospital/admit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

/* ===============================
   🚑 AMBULANCE MODULE
   Manage ambulance booking and status tracking.
================================ */
// Book an ambulance for a patient
export const bookAmbulance = async (data) => {
  const res = await fetch(`${BASE_URL}/ambulance/book`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

// Get current ambulance status (location, availability, assigned patient)
export const getAmbulanceStatus = async () => {
  const res = await fetch(`${BASE_URL}/ambulance/status`);
  return res.json();
};
/* ===============================
   🔬 DIAGNOSTIC SEARCH  ✅ FIX
================================ */
export const searchDiagnosticPatient = async (healthId) => {
  const res = await fetch(
    `${BASE_URL}/diagnostic/search/${healthId}`
  );
  return res.json();
};
