const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema(
  {
    appointmentId: {
      type: String,
      unique: true,
      required: true
    },

    healthId: {
      type: String,
      required: true
    },

    hospitalId: {
      type: String,
      required: true
    },

    hospitalName: {
      type: String,
      required: true
    },

    doctorId: {
      type: String,
      required: true
    },

    doctorName: {
      type: String,
      required: true
    },

    appointmentDate: {
      type: Date,
      required: true
    },

    visitType: {
      type: String,
      enum: ["OPD", "EMERGENCY", "FOLLOW_UP"],
      default: "OPD"
    },

    status: {
      type: String,
      enum: ["BOOKED", "COMPLETED", "CANCELLED"],
      default: "BOOKED"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", AppointmentSchema);
