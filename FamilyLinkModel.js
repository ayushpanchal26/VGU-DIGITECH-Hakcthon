const mongoose = require("mongoose");

const FamilyLinkSchema = new mongoose.Schema(
  {
    headHealthId: {
      type: String,
      required: true
    },

    memberHealthId: {
      type: String,
      required: true
    },

    relation: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING"
    },

    accessLevel: {
      type: String,
      enum: ["READ_ONLY"],
      default: "READ_ONLY"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FamilyLink", FamilyLinkSchema);
