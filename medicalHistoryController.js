const Appointment = require("../models/AppointmentModel");
const Prescription = require("../models/PrescriptionModel");
const LabReport = require("../models/LabReportModel");
const Pharmacy = require("../models/PharmacyModel");

const getLatestMedicalHistory = async (req, res) => {
  try {
    const { healthId } = req.params;

    if (!healthId) {
      return res.status(400).json({ message: "Health ID is required" });
    }

    const appointments = await Appointment.find({
      healthId,
      status: "COMPLETED"
    }).sort({ appointmentDate: -1 });
    
    if (appointments.length === 0) {
      return res.status(404).json({ message: "No medical history found" });
    }

    const history = [];

    for (const appt of appointments) {
      const prescription = await Prescription.findOne({
        appointmentId: appt.appointmentId
      });

      const labReport = await LabReport.findOne({
        appointmentId: appt.appointmentId
      });

      const pharmacy = await Pharmacy.findOne({
        healthId,
        prescriptionId: prescription?._id
      });

      history.push({
        visit: {
          appointmentId: appt.appointmentId,
          hospitalName: appt.hospitalName,
          doctorName: appt.doctorName,
          appointmentDate: appt.appointmentDate,
          visitType: appt.visitType
        },
        prescription: prescription || null,
        labReport: labReport || null,
        medicines: pharmacy || null
      });
    }

    return res.status(200).json(history);

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch medical history",
      error: error.message
    });
  }
};

module.exports = { getLatestMedicalHistory };
