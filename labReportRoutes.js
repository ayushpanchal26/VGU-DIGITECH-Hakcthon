const express = require("express");
const router = express.Router();

const { uploadLabReport } = require("../controllers/labReportController");

// UPLOAD LAB REPORT (Diagnostic Center)
router.post("/upload", uploadLabReport);

module.exports = router;
