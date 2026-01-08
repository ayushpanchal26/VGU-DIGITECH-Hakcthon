const mongoose = require("mongoose");

const LabReportSchema = new mongoose.Schema(
  {
    labReportId: {
      type: String,
      unique: true,
      required: true,
    },

    labRequestId: {
      type: String,
      required: true,
    },

    appointmentId: {
      type: String,
      required: true,
    },

    healthId: {
      type: String,
      required: true,
    },

    labId: {
      type: String,
      required: true,
    },

    labName: {
      type: String,
      required: true,
    },

    results: [
      {
        testName: {
          type: String,
          required: true,
        },
        result: {
          type: String,
          required: true,
        },
      },
    ],

    reportFileUrl: {
      type: String,
    },

    // 🔹 NEW: image(s) attached to this lab report
    images: [
      {
        imageId: {
          type: String,
          // optional; you can generate something like "IMG1", "IMG2" if you want
        },
        imageType: {
          type: String, // e.g. "X-ray", "MRI", "Ultrasound", "ECG Snapshot Image"
        },
        bodyPart: {
          type: String, // e.g. "Chest", "Brain", "Right Knee"
        },
        captureDate: {
          type: Date,
        },

        // one report can have multiple image URLs (front, lateral, zoomed, etc.)
        imageUrls: [
          {
            type: String, // store HTTPS URL to S3 / Cloudinary / etc.
          },
        ],

        // optional text fields (match your vector data design)
        linkedReportId: {
          type: String, // if you want to link to another report id like R1, R2...
        },
        doctorId: {
          type: String,
        },
        descriptionText: {
          type: String,
        },
        aiSummary: {
          type: String,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("LabReport", LabReportSchema);
