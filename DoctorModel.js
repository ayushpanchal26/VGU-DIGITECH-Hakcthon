const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    specialization: {
      type: String,
      required: true
    },

    hospitalName: {
      type: String
    },

    doctorId: {
      type: String,
      unique: true
    },

    role: {
      type: String,
      default: "DOCTOR"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", DoctorSchema);
