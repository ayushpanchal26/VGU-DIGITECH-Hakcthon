const express = require("express");
const router = express.Router();
const { bookAmbulance, getAmbulanceStatus } = require("../controllers/ambulanceController");

// POST book an ambulance
router.post("/book", bookAmbulance);

// GET current ambulance status
router.get("/status", getAmbulanceStatus);

module.exports = router;