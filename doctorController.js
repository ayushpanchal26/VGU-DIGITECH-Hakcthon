// Doctor controller with mocked data for demonstration

// Return a list of today's appointments for a given doctor
const getTodayAppointments = async (req, res) => {
  const { doctorId } = req.params;
  // Mocked appointments; in a real implementation this would query the database
  const appointments = [
    { time: "10:00 AM", patientName: "John Doe", healthId: "HID-8842" },
    { time: "11:30 AM", patientName: "Jane Roe", healthId: "HID-8821" },
    { time: "02:15 PM", patientName: "Rahul Sharma", healthId: "HID-8877" }
  ];
  return res.json(appointments);
};

// Return a patient's full record for doctor view
const getPatientRecord = async (req, res) => {
  const { healthId } = req.params;
  // Mocked record; normally would aggregate data from various models
  const record = {
    summary: { age: 34, bloodGroup: "A+", allergies: "None" },
    history: ["Visited City Hospital on 14 Aug 2025 for fever"],
    prescriptions: [
      {
        date: "14 Aug 2025",
        medicines: [
          { name: "Paracetamol", dosage: "500mg", duration: "5 days" },
          { name: "Ibuprofen", dosage: "400mg", duration: "3 days" }
        ]
      }
    ],
    reports: [
      { date: "16 Aug 2025", test: "CBC", result: "Normal" },
      { date: "20 Aug 2025", test: "X-Ray", result: "Normal" }
    ]
  };
  return res.json(record);
};

// Accept a prescription submission from doctor to patient
const postPrescription = async (req, res) => {
  // We simply acknowledge receipt of the prescription and return a message
  return res.json({ message: "Prescription recorded successfully" });
};

module.exports = {
  getTodayAppointments,
  getPatientRecord,
  postPrescription
};