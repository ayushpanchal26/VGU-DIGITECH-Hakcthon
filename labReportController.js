const LabReport = require("../models/LabReportModel");

// UPLOAD LAB REPORT
const uploadLabReport = async (req, res) => {
  try {
    const {
      healthId,
      doctorId,
      testName,
      reportUrl,
      diagnosticCenterName
    } = req.body;

    if (!healthId || !testName || !reportUrl || !diagnosticCenterName) {
      return res.status(400).json({
        message: "healthId, testName, reportUrl and diagnosticCenterName are required"
      });
    }

    const labReport = new LabReport({
      healthId,
      doctorId,
      testName,
      reportUrl,
      diagnosticCenterName
    });

    await labReport.save();

    res.status(201).json({
      message: "Lab report uploaded successfully",
      labReport
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to upload lab report",
      error: error.message
    });
  }
};

// GET LAB REPORTS FOR USER
const getUserLabReports = async (req, res) => {
  try {
    const { healthId } = req.params;

    if (!healthId) {
      return res.status(400).json({
        message: "Health ID is required"
      });
    }

    const reports = await LabReport.find({ healthId }).sort({
      createdAt: -1
    });

    res.status(200).json({
      message: "Lab reports fetched successfully",
      reports
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch lab reports",
      error: error.message
    });
  }
};

module.exports = {
  uploadLabReport,
  getUserLabReports

};
