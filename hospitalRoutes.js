const express = require("express");
const router = express.Router();
const { getDashboard, admitPatient } = require("../controllers/hospitalController");

// GET dashboard stats
router.get("/dashboard", getDashboard);

// POST admit/discharge patient
router.post("/admit", admitPatient);

module.exports = router;