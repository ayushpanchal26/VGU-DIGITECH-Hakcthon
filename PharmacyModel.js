const mongoose = require("mongoose");

const PharmacySchema = new mongoose.Schema(
  {
    healthId: {
      type: String,
      required: true
    },

    prescriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Prescription",
      required: true
    },

    pharmacyName: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["PENDING", "DISPENSED"],
      default: "PENDING"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pharmacy", PharmacySchema);
