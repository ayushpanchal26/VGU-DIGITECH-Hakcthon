const express = require("express");
const router = express.Router();
const LabReport = require("../models/LabReportModel");
const User = require("../models/UserModel");

// 🔍 Search patient lab requests by Health ID
router.get("/search/:healthId", async (req, res) => {
  try {
    const { healthId } = req.params;

    // 1️⃣ Validate user exists
    const user = await User.findOne({ healthId });
    if (!user) {
      return res.status(404).json({ message: "Patient not found" });
    }

    // 2️⃣ Fetch lab reports (latest first)
    const labReports = await LabReport.find({ healthId })
      .sort({ createdAt: -1 });

    if (!labReports.length) {
      return res.status(404).json({
        message: "No lab requests found"
      });
    }

    // 3️⃣ Transform data for frontend (NO UI CHANGE)
    const formatted = labReports.map((r) => ({
      name: user.name,
      healthId: r.healthId,
      requestedBy: r.labName,
      test: r.results.map(t => t.testName),
      priority: "Routine", // static (not in schema)
      appointmentId: r.appointmentId,
      labReportId: r.labReportId
    }));

    res.json(formatted);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
