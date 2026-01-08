const mongoose = require("mongoose");

const PrescriptionSchema = new mongoose.Schema(
  {
    prescriptionId: {
      type: String,
      unique: true,
      required: true
    },

    appointmentId: {
      type: String,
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

    doctorId: {
      type: String,
      required: true
    },

    doctorName: {
      type: String,
      required: true
    },

    medicines: [
      {
        name: { type: String, required: true },
        dosage: { type: String, required: true },
        frequency: { type: String, required: true },
        duration: { type: String, required: true }
      }
    ],

    notes: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Prescription", PrescriptionSchema);
