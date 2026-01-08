const express = require("express");
const router = express.Router();

const {
  requestFamilyAccess,
  getPendingRequests,
  updateFamilyRequest,
  getMyFamily
} = require("../controllers/familyController");

// 1️⃣ Send family request
// POST /api/family/request
router.post("/request", requestFamilyAccess);

// 2️⃣ Get pending requests (for MEMBER)
// GET /api/family/pending/:healthId
router.get("/pending/:healthId", getPendingRequests);

// 3️⃣ Accept / Reject request (MEMBER)
// PUT /api/family/respond/:healthId
router.put("/respond/:healthId", updateFamilyRequest);

// 4️⃣ Get approved family (HEAD or MEMBER)
// GET /api/family/:healthId
router.get("/:healthId", getMyFamily);

module.exports = router;
