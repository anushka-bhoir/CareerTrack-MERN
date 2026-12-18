require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const applicationRoutes = require("./routes/applications");
const authRoutes = require("./routes/auth");
const Application = require("./models/Application");
const auth = require("./middleware/auth");
const app = express();
app.use(cors({
  origin: process.env.CLIENT_ORIGIN,
  credentials: true
}));
app.use(express.json());
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    message: "Internship Tracker API is running"
  });
});
// AUTHENTICATION
app.use("/api/auth", authRoutes);
// APPLICATIONS
app.use("/api/applications", applicationRoutes);
// DASHBOARD STATISTICS
app.get("/api/stats", auth, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [total, applied, interview, offer, rejected] =
      await Promise.all([
        Application.countDocuments({ user: userId }),
        Application.countDocuments({
          user: userId,
          status: "Applied"
        }),
        Application.countDocuments({
          user: userId,
          status: "Interview"
        }),
        Application.countDocuments({
          user: userId,
          status: "Offer"
        }),
        Application.countDocuments({
          user: userId,
          status: "Rejected"
        })
      ]);
    res.json({
      total,
      applied,
      interview,
      offer,
      rejected
    });
  } catch (error) {
    next(error);
  }
});
// 404 HANDLER
app.use((req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});
// ERROR HANDLER
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.code === 11000) {
    return res.status(409).json({
      message: "This record already exists"
    });
  }
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: err.message
    });
  }
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID or data format"
    });
  }
  res.status(err.status || 500).json({
    message: err.message || "Unexpected server error"
  });
});
const PORT = process.env.PORT || 5000;
if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
  console.error("MONGODB_URI and JWT_SECRET must be configured");
  process.exit(1);
}
// MONGODB ATLAS CONNECTION
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Atlas Connected Successfully");
    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB Atlas Connection Failed:", error.message);
    process.exit(1);
  });