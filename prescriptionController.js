const Prescription = require("../models/PrescriptionModel");
const Appointment = require("../models/AppointmentModel");

// CREATE PRESCRIPTION
const createPrescription = async (req, res) => {
  try {
    const { healthId, doctorId, diagnosis, medicines, appointmentId } = req.body;

    if (!healthId || !doctorId || !diagnosis) {
      return res.status(400).json({
        message: "healthId, doctorId and diagnosis are required"
      });
    }

    // Save prescription
    const prescription = new Prescription({
      healthId,
      doctorId,
      diagnosis,
      medicines
    });

    await prescription.save();

    // Mark appointment as completed (if appointmentId provided)
    if (appointmentId) {
      await Appointment.findByIdAndUpdate(appointmentId, {
        status: "COMPLETED"
      });
    }

    res.status(201).json({
      message: "Prescription created successfully",
      prescription
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create prescription",
      error: error.message
    });
  }
};

// GET PRESCRIPTIONS FOR USER
const getUserPrescriptions = async (req, res) => {
  try {
    const { healthId } = req.params;

    if (!healthId) {
      return res.status(400).json({
        message: "Health ID is required"
      });
    }

    const prescriptions = await Prescription.find({ healthId }).sort({
      createdAt: -1
    });

    res.status(200).json({
      message: "User prescriptions fetched successfully",
      prescriptions
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch prescriptions",
      error: error.message
    });
  }
};

module.exports = {
  createPrescription,
  getUserPrescriptions
};
