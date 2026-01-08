// Simple ambulance controller storing status in memory
let ambulanceStatus = {
  location: { lat: 26.9191, lon: 75.7836 },
  status: "AVAILABLE",
  assigned: null
};

// Book an ambulance for a patient
const bookAmbulance = async (req, res) => {
  const { healthId } = req.body;
  if (!healthId) {
    return res.status(400).json({ message: "healthId is required" });
  }
  ambulanceStatus = {
    location: { lat: 26.9191, lon: 75.7836 },
    status: "BUSY",
    assigned: healthId
  };
  return res.json({ message: "Ambulance booked", ambulanceId: "AMB1", eta: "8 minutes" });
};

// Return current ambulance status
const getAmbulanceStatus = async (req, res) => {
  return res.json(ambulanceStatus);
};

module.exports = {
  bookAmbulance,
  getAmbulanceStatus
};