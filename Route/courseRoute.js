
const express = require("express");
const router = express.Router();

const auth = require("../Middlewares/auth");
const {
  createCourse,
  getCourses,
} = require("../Controller/courselistController");


router.post("/courses",auth(["teacher"]),createCourse);

// Teacher + Student – view
router.get(
  "/courses",
  auth(["teacher", "student"]),
  getCourses
);

module.exports = router;
