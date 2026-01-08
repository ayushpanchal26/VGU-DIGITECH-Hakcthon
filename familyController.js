const FamilyLink = require("../models/FamilyLinkModel");
const User = require("../models/UserModel");

/* =====================================================
   1️⃣ SEND FAMILY REQUEST (HEAD → MEMBER)
===================================================== */
const requestFamilyAccess = async (req, res) => {
  try {
    const { headHealthId, memberHealthId, relation } = req.body;

    if (!headHealthId || !memberHealthId || !relation) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (headHealthId === memberHealthId) {
      return res.status(400).json({ message: "Cannot add yourself" });
    }

    // Check both users exist
    const head = await User.findOne({ healthId: headHealthId });
    const member = await User.findOne({ healthId: memberHealthId });

    if (!head || !member) {
      return res.status(404).json({ message: "Health ID not found" });
    }

    // Prevent duplicate request
    const existing = await FamilyLink.findOne({
      headHealthId,
      memberHealthId
    });

    if (existing) {
      return res
        .status(409)
        .json({ message: "Family request already exists" });
    }

    const request = await FamilyLink.create({
      headHealthId,
      memberHealthId,
      relation,
      status: "PENDING"
    });

    res.status(201).json({
      message: "Family request sent successfully",
      request
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =====================================================
   2️⃣ GET PENDING REQUESTS (FOR MEMBER)
===================================================== */
const getPendingRequests = async (req, res) => {
  try {
    const { healthId } = req.params;

    const requests = await FamilyLink.find({
      memberHealthId: healthId,
      status: "PENDING"
    });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =====================================================
   3️⃣ ACCEPT / REJECT REQUEST (MEMBER)
===================================================== */
const updateFamilyRequest = async (req, res) => {
  try {
    const { healthId } = req.params; // member
    const { requestId, action } = req.body; // APPROVED / REJECTED

    if (!requestId || !action) {
      return res.status(400).json({
        message: "Request ID and action required"
      });
    }

    if (!["APPROVED", "REJECTED"].includes(action)) {
      return res.status(400).json({ message: "Invalid action" });
    }

    const request = await FamilyLink.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    // 🔐 Only MEMBER can respond
    if (request.memberHealthId !== healthId) {
      return res.status(403).json({ message: "Unauthorized action" });
    }

    request.status = action;
    await request.save();

    res.json({
      message: `Family request ${action.toLowerCase()}`,
      request
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =====================================================
   4️⃣ GET MY FAMILY (APPROVED ONLY)
===================================================== */
const getMyFamily = async (req, res) => {
  try {
    const { healthId } = req.params;

    const family = await FamilyLink.find({
      $or: [
        { headHealthId: healthId },
        { memberHealthId: healthId }
      ],
      status: "APPROVED"
    });

    res.json(family);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  requestFamilyAccess,
  getPendingRequests,
  updateFamilyRequest,
  getMyFamily
};
