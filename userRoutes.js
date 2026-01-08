const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  registerDoctor,
  loginDoctor
} = require("../controllers/userController");

// USER ROUTES
router.post("/register", registerUser);
router.post("/login", loginUser);

// DOCTOR ROUTES
router.post("/doctor/register", registerDoctor);
router.post("/doctor/login", loginDoctor);

module.exports = router;
