const express = require("express");
const router = express.Router();

const { createPrescription } = require("../controllers/prescriptionController");
const { getUserPrescriptions } = require("../controllers/prescriptionController");

// GET USER PRESCRIPTIONS
router.get("/user/:healthId", getUserPrescriptions);

// CREATE PRESCRIPTION
router.post("/create", createPrescription);

module.exports = router;
