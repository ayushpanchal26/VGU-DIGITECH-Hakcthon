const Pharmacy = require("../models/PharmacyModel");
const Prescription = require("../models/PrescriptionModel");

// DISPENSE MEDICINE
const dispenseMedicine = async (req, res) => {
  try {
    const { healthId, prescriptionId, pharmacyName } = req.body;

    if (!healthId || !prescriptionId || !pharmacyName) {
      return res.status(400).json({
        message: "healthId, prescriptionId and pharmacyName are required"
      });
    }

    // Create pharmacy record
    const pharmacyRecord = new Pharmacy({
      healthId,
      prescriptionId,
      pharmacyName,
      status: "DISPENSED"
    });

    await pharmacyRecord.save();

    res.status(201).json({
      message: "Medicine dispensed successfully",
      pharmacyRecord
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to dispense medicine",
      error: error.message
    });
  }
};

module.exports = {
  dispenseMedicine
};
