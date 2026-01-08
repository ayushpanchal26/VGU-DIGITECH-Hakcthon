require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");



const app = express();

// MIDDLEWARE
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use((req, res, next) => {
  console.log("REQ:", req.method, req.url);
  next();
});

// ROUTES ✅ (ADD THIS LINE)
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/prescriptions", require("./routes/prescriptionRoutes"));
app.use("/api/labreports", require("./routes/labReportRoutes"));
app.use("/api/pharmacy", require("./routes/pharmacyRoutes"));
app.use("/api/medical-history",require("./routes/medicalHistoryRoutes"));
app.use("/api/family", require("./routes/familyRoutes"));
app.use("/api/diagnostic", require("./routes/diagnosticRoutes"));
// Additional modules
app.use("/api/doctor", require("./routes/doctorRoutes"));
app.use("/api/hospital", require("./routes/hospitalRoutes"));
app.use("/api/ambulance", require("./routes/ambulanceRoutes"));

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend running");
});

// DB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// SERVER
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
