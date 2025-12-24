const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();

const connectDB = require("./Database/connectDB");

const authRoutes = require("./Route/authRoutes");
const courseRoutes = require("./Route/courseRoute");

const app = express();
const cron = require("node-cron");
const fs = require("fs");



cron.schedule("0 0 * * *", () => {
  console.log("Daily cleanup started");

  console.log("Cleanup done");
});


// middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); 

// routes
app.use("/api", authRoutes);
app.use("/api", courseRoutes);

connectDB();

// server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running in the port ${PORT}`);
});
