const express = require("express");
const router = express.Router();

const { dispenseMedicine } = require("../controllers/pharmacyController");

// DISPENSE MEDICINE
router.post("/dispense", dispenseMedicine);

module.exports = router;
