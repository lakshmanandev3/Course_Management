const express = require("express");
const router = express.Router();
const auth = require("../Middlewares/auth");
const {
  updateProgress,
  getProgress,
} = require("../Controller/progressController");



router.post("/progress", auth(["student"]), updateProgress);
router.get("/progress", auth(["student"]), getProgress);

module.exports = router;
