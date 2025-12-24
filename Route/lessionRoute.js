const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");
const {
  addLesson,
  getLessonsByCourse,
} = require("../controllers/lessonController");


router.post("/courses/:courseId/lessons",auth(["teacher"]),
upload.single("file"),
  addLesson
);


router.get(
  "/courses/:courseId/lessons",
  auth(["teacher", "student"]),
  getLessonsByCourse
);

module.exports = router;
