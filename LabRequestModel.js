const mongoose = require("mongoose");

const LabRequestSchema = new mongoose.Schema(
  {
    labRequestId: {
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

    tests: [
      {
        testName: {
          type: String,
          required: true
        },
        status: {
          type: String,
          enum: ["PENDING", "COMPLETED"],
          default: "PENDING"
        }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("LabRequest", LabRequestSchema);
