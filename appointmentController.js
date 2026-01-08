const Appointment = require("../models/AppointmentModel");

// BOOK APPOINTMENT
const bookAppointment = async (req, res) => {
  try {
    const { healthId, doctorId, appointmentDate } = req.body;

    if (!healthId || !doctorId || !appointmentDate) {
      return res.status(400).json({
        message: "healthId, doctorId and appointmentDate are required"
      });
    }

    const appointment = new Appointment({
      healthId,
      doctorId,
      appointmentDate
    });

    await appointment.save();

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to book appointment",
      error: error.message
    });
  }
};

// GET APPOINTMENTS FOR DOCTOR
const getDoctorAppointments = async (req, res) => {
  try {
    const { doctorId } = req.params;

    if (!doctorId) {
      return res.status(400).json({
        message: "Doctor ID is required"
      });
    }

    const appointments = await Appointment.find({ doctorId }).sort({
      appointmentDate: 1
    });

    res.status(200).json({
      message: "Appointments fetched successfully",
      appointments
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch appointments",
      error: error.message
    });
  }
};

// GET APPOINTMENTS FOR USER
const getUserAppointments = async (req, res) => {
  try {
    const { healthId } = req.params;

    if (!healthId) {
      return res.status(400).json({
        message: "Health ID is required"
      });
    }

    const appointments = await Appointment.find({ healthId }).sort({
      appointmentDate: -1
    });

    res.status(200).json({
      message: "User appointments fetched successfully",
      appointments
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user appointments",
      error: error.message
    });
  }
};



module.exports = {
  bookAppointment,
  getDoctorAppointments,
  getUserAppointments
};
