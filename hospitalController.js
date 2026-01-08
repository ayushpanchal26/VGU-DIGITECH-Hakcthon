// Hospital controller returning mocked data for demonstration

// Live dashboard statistics
const getDashboard = async (req, res) => {
  const stats = {
    opds: 12,
    admissions: 5,
    ambulances: 3,
    doctorAvailability: 7,
    emergencyAlerts: 1
  };
  return res.json(stats);
};

// Admit or discharge a patient (mocked)
const admitPatient = async (req, res) => {
  const { healthId, bedNumber } = req.body;
  if (!healthId || !bedNumber) {
    return res.status(400).json({ message: "healthId and bedNumber are required" });
  }
  return res.json({ message: "Patient admitted", bedNumber });
};

module.exports = {
  getDashboard,
  admitPatient
};