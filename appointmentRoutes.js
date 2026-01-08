const express = require("express");
const router = express.Router();


const { getDoctorAppointments } = require("../controllers/appointmentController");
const { bookAppointment } = require("../controllers/appointmentController");
const { getUserAppointments } = require("../controllers/appointmentController");

// BOOK APPOINTMENT
router.post("/book", bookAppointment);


// GET APPOINTMENTS FOR DOCTOR
router.get("/doctor/:doctorId", getDoctorAppointments);



// GET APPOINTMENTS FOR USER
router.get("/user/:healthId", getUserAppointments);


module.exports = router;
