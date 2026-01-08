const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    healthId: {
      type: String,
      unique: true,
      required: true
    },

    name: {
      type: String,
      required: true
    },

    age: {
      type: Number
    },

    gender: {
      type: String
    },

    phone: {
      type: String
    },

   password: {                // 👈 ADDED
    type: String,
    required: true
  },

    role: {
      type: String,
      default: "USER"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
