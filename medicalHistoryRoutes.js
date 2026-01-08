const express = require("express");
const router = express.Router();

const {
  getLatestMedicalHistory
} = require("../controllers/medicalHistoryController");

// GET latest medical history
router.get("/:healthId", getLatestMedicalHistory);

module.exports = router;
