const express = require("express");
const router = express.Router();
const {
  getTodayAppointments,
  getPatientRecord,
  postPrescription
} = require("../controllers/doctorController");

// GET today's appointments for the doctor
router.get("/:doctorId/today", getTodayAppointments);

// GET a patient's record by health ID
router.get("/patient/:healthId", getPatientRecord);

// POST a new prescription
router.post("/prescription", postPrescription);

module.exports = router;